// POST /api/report: records a request for the State of AI in AEC report,
// tells the team by email, and returns the address of the PDF.
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");
const {applyCors} = require("./lib/cors");
const {getDb} = require("./lib/db");

const REPORT_URL = "/downloads/state-of-ai-in-aec-2027.pdf";
const EDITION = "2027";
const FIELDS = ["firstName", "lastName", "email", "company", "jobTitle"];
const MAX_BODY_BYTES = 5000;
const MAX_PER_DAY = 500;
const MAX_PER_MINUTE = 20;
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;

let recent = [];

/**
 * Check and trim the submitted fields.
 * @param {Object} body - Parsed JSON body
 * @return {{ok: boolean, field: (string|undefined), value: Object}} Result
 */
const validate = (body) => {
  const value = {};
  for (const name of FIELDS) {
    const raw = body && body[name];
    const text = typeof raw === "string" ?
      // eslint-disable-next-line no-control-regex
      raw.replace(/[\u0000-\u001f\u007f]+/g, " ").trim() : "";
    const limit = name === "email" ? 254 : 120;
    if (!text || text.length > limit) return {ok: false, field: name, value};
    value[name] = text;
  }
  if (!EMAIL_RE.test(value.email)) return {ok: false, field: "email", value};
  return {ok: true, value};
};

/**
 * Count today's requests and refuse once the daily limit is reached.
 * @return {Promise<boolean>} true while under the limit
 */
const underDailyLimit = async () => {
  const day = new Date().toISOString().slice(0, 10);
  const ref = getDb().collection("reportUsage").doc(day);
  return getDb().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const count = (snap.exists && snap.data().count) || 0;
    if (count >= MAX_PER_DAY) return false;
    tx.set(ref, {count: count + 1}, {merge: true});
    return true;
  });
};

const notify = (lead) => nodemailer.createTransport({
  service: "gmail",
  auth: {user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS},
}).sendMail({
  from: `Propagent website <${process.env.EMAIL_USER}>`,
  to: process.env.EMAIL_USER,
  replyTo: lead.email,
  subject: "New request for the State of AI in AEC report",
  text: [
    `Name: ${lead.firstName} ${lead.lastName}`,
    `Email: ${lead.email}`,
    `Company: ${lead.company}`,
    `Job title: ${lead.jobTitle}`,
  ].join("\n"),
});

const handler = async (req, res) => {
  if (applyCors(req, res)) return;
  res.set("Cache-Control", "no-store");
  if (req.method !== "POST") {
    return res.status(405).json({error: "method_not_allowed"});
  }
  if (!/application\/json/i.test(req.headers["content-type"] || "")) {
    return res.status(415).json({error: "unsupported_media_type"});
  }
  if (((req.rawBody && req.rawBody.length) || 0) > MAX_BODY_BYTES) {
    return res.status(413).json({error: "payload_too_large"});
  }
  // A filled hidden field means a bot: answer normally and record nothing.
  if (req.body && req.body.website) return res.json({url: REPORT_URL});
  const check = validate(req.body);
  if (!check.ok) {
    return res.status(400).json({error: "bad_request", field: check.field});
  }
  const now = Date.now();
  recent = recent.filter((time) => now - time < 60000);
  if (recent.length >= MAX_PER_MINUTE) {
    return res.status(429).json({error: "rate_limited"});
  }
  recent.push(now);

  const results = await Promise.allSettled([
    (async () => {
      if (!(await underDailyLimit())) {
        const error = new Error("daily limit");
        error.code = "over_capacity";
        throw error;
      }
      await getDb().collection("reportLeads").add({
        ...check.value,
        edition: EDITION,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    })(),
  ]);
  const saved = results[0].status === "fulfilled";
  if (!saved && results[0].reason.code === "over_capacity") {
    return res.status(429).json({error: "over_capacity"});
  }
  if (!saved) logger.error("report: save failed", results[0].reason);
  let sent = false;
  try {
    await notify(check.value);
    sent = true;
  } catch (e) {
    logger.error("report: notification failed", e);
  }
  if (!saved && !sent) return res.status(503).json({error: "unavailable"});
  return res.json({url: REPORT_URL});
};

exports.report = onRequest({
  secrets: ["EMAIL_USER", "EMAIL_PASS"],
  timeoutSeconds: 30,
  memory: "256MiB",
  maxInstances: 2,
}, handler);
exports._internal = {validate};
