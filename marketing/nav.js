/* Top bar menus. Markup comes from site-nav.mjs.
 * Listeners sit on document because the RFP Grader re-renders its header after load.
 */
(function () {
  "use strict";

  var OPEN_DELAY = 90;
  var CLOSE_DELAY = 220;
  var openTimer;
  var closeTimer;
  // A menu opened by hovering stays open on the first click instead of snapping shut.
  var openedByHover = false;

  document.documentElement.classList.add("nav-ready");

  function closest(target, selector) {
    return target && target.closest ? target.closest(selector) : null;
  }

  function openTrigger() {
    return document.querySelector(".site-nav-top[aria-expanded='true']");
  }

  function clearTimers() {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
  }

  function close() {
    clearTimers();
    var trigger = openTrigger();
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  }

  function open(trigger, byHover) {
    if (openTrigger() !== trigger) close();
    clearTimers();
    trigger.setAttribute("aria-expanded", "true");
    openedByHover = byHover;
  }

  function closeMobileMenu() {
    var menu = document.querySelector(".site-menu[open]");
    if (menu) menu.removeAttribute("open");
    return menu;
  }

  // Role links (/#ps-bd) select that role's tab, then bring the section into view.
  function showRole() {
    var input = /^#ps-[a-z]+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (!input) return;
    input.checked = true;
    var section = closest(input, "section");
    if (section) section.scrollIntoView();
  }

  document.addEventListener("click", function (event) {
    var trigger = closest(event.target, "button.site-nav-top");
    if (trigger) {
      if (openTrigger() === trigger && !openedByHover) close();
      else open(trigger, false);
      return;
    }
    if (closest(event.target, ".topbar a")) {
      close();
      closeMobileMenu();
      // The hash does not change when the same role is chosen twice.
      setTimeout(showRole, 0);
      return;
    }
    if (!closest(event.target, ".site-nav-panel")) close();
    if (!closest(event.target, ".site-menu")) closeMobileMenu();
  });

  document.addEventListener("pointerover", function (event) {
    if (event.pointerType !== "mouse") return;
    var top = closest(event.target, ".site-nav-top");
    if (top) {
      clearTimers();
      if (top.tagName === "BUTTON") {
        if (openTrigger() !== top) openTimer = setTimeout(function () { open(top, true); }, OPEN_DELAY);
      } else if (openTrigger()) {
        closeTimer = setTimeout(close, CLOSE_DELAY);
      }
      return;
    }
    clearTimeout(openTimer);
    if (closest(event.target, ".site-nav-panel")) {
      clearTimeout(closeTimer);
    } else if (openTrigger() && openedByHover) {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(close, CLOSE_DELAY);
    }
  });

  document.documentElement.addEventListener("pointerleave", function () {
    clearTimeout(openTimer);
    if (openedByHover) closeTimer = setTimeout(close, CLOSE_DELAY);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var trigger = openTrigger();
    if (trigger) {
      var focusInside = closest(document.activeElement, ".site-nav-item");
      close();
      if (focusInside) trigger.focus();
      return;
    }
    var menu = closeMobileMenu();
    if (menu) menu.querySelector("summary").focus();
  });

  document.addEventListener("focusin", function (event) {
    var trigger = openTrigger();
    if (trigger && !trigger.parentElement.contains(event.target)) close();
  });

  window.addEventListener("hashchange", showRole);
  showRole();
})();
