(function () {
  var toggle = document.querySelector(".billing-toggle");
  if (toggle) {
    var options = toggle.querySelectorAll(".billing-option");
    var amounts = document.querySelectorAll(".price .amount");
    var periods = document.querySelectorAll(".price .period");

    function setBilling(period) {
      options.forEach(function (btn) {
        var active = btn.getAttribute("data-billing") === period;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      amounts.forEach(function (el) {
        el.textContent = el.getAttribute("data-" + period);
      });
      periods.forEach(function (el) {
        el.textContent = el.getAttribute("data-" + period);
      });
    }

    options.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setBilling(btn.getAttribute("data-billing"));
      });
    });
  }

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".mode-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".mode-panel"));
  var composerLabel = document.querySelector("[data-composer-label]");
  var composerCopy = {
    text: "Ask about any product…",
    voice: "Tap the mic or keep talking…",
    photo: "Drop a photo to search…"
  };

  function activateMode(mode, focusTab) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute("data-mode") === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    });

    panels.forEach(function (panel) {
      var active = panel.getAttribute("data-panel") === mode;
      panel.classList.toggle("is-active", active);
      if (active) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });

    if (composerLabel) {
      composerLabel.textContent = composerCopy[mode] || composerCopy.text;
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateMode(tab.getAttribute("data-mode"), false);
    });

    tab.addEventListener("keydown", function (event) {
      if (!tabs.length) return;
      var index = tabs.indexOf(tab);
      var next = index;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      activateMode(tabs[next].getAttribute("data-mode"), true);
    });
  });

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (navToggle && nav) {
    function setNavOpen(open) {
      nav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    navToggle.addEventListener("click", function () {
      setNavOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNavOpen(false);
    });
  }
})();
