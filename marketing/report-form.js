/* Report request form: sends the details, then shows the link the server returns. */
(function () {
  "use strict";
  var form = document.getElementById("report-form");
  if (!form) return;
  var status = document.getElementById("report-status");
  var button = form.querySelector("button[type=submit]");
  var say = function (text) { status.textContent = text; };
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var body = {};
    new FormData(form).forEach(function (value, key) { body[key] = String(value).trim(); });
    button.disabled = true;
    say("Sending…");
    fetch("/api/report", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(body),
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (!response.ok || !/^\/downloads\/[\w.-]+\.pdf$/.test(data.url || "")) {
          var error = new Error("request failed");
          error.field = data.field;
          throw error;
        }
        document.getElementById("report-link").href = data.url;
        form.hidden = true;
        var done = document.getElementById("report-done");
        done.hidden = false;
        done.focus();
      });
    }).catch(function (error) {
      button.disabled = false;
      say(error.field ? "Please check the details and try again." : "That did not go through. Try again, or write to team@propagent.ai and we will send you the report.");
    });
  });
})();
