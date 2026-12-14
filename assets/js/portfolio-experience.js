(function () {
  var root = document.querySelector("[data-project-showcase]");
  if (root) {
    var list = root.querySelector("[data-project-tablist]");
    var tabs = Array.from(list.querySelectorAll("[data-project-tab]"));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.hash.slice(1)); });
    if (tabs.length && panels.every(function (panel) { return root.contains(panel); })) {
      list.setAttribute("role", "tablist");
      var selected = -1;

      function select(index, focus) {
        if (index !== selected) {
          tabs.forEach(function (tab, position) {
            var active = position === index;
            tab.setAttribute("aria-selected", String(active));
            tab.tabIndex = active ? 0 : -1;
            panels[position].hidden = !active;
            panels[position].classList.toggle("is-entering", active && selected !== -1);
          });
          selected = index;
        }
        if (focus) tabs[index].focus();
      }

      function indexFromHash() {
        return tabs.findIndex(function (tab) { return tab.hash === window.location.hash; });
      }

      tabs.forEach(function (tab, index) {
        var panel = panels[index];
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", tab.id);
        panel.tabIndex = 0;

        tab.addEventListener("click", function (event) {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          select(index, false);
        });

        tab.addEventListener("keydown", function (event) {
          var next;
          switch (event.key) {
            case "ArrowLeft": next = (index - 1 + tabs.length) % tabs.length; break;
            case "ArrowRight": next = (index + 1) % tabs.length; break;
            case "Home": next = 0; break;
            case "End": next = tabs.length - 1; break;
            case " ": next = index; break;
            default: return;
          }
          event.preventDefault();
          select(next, true);
        });
      });

      select(Math.max(0, indexFromHash()), false);
      window.addEventListener("hashchange", function () {
        var index = indexFromHash();
        if (index !== -1) select(index, false);
      });
    }
  }

  var hero = document.querySelector("[data-folio-hero]");
  var signal = hero && hero.querySelector("[data-signal-art]");
  if (!signal || !window.matchMedia) return;

  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var frame = 0;
  var x, y;
  function reset() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    signal.classList.remove("is-responsive");
    signal.style.removeProperty("--light-x");
    signal.style.removeProperty("--light-y");
  }

  function update() {
    frame = 0;
    var rect = hero.getBoundingClientRect();
    signal.style.setProperty("--light-x", 18 + 64 * (x - rect.left) / rect.width + "%");
    signal.style.setProperty("--light-y", 20 + 60 * (y - rect.top) / rect.height + "%");
    signal.classList.add("is-responsive");
  }

  hero.addEventListener("pointermove", function (event) {
    if (motion.matches || event.pointerType !== "mouse") return;
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = window.requestAnimationFrame(update);
  }, { passive: true });

  hero.addEventListener("pointerleave", reset);
  if (motion.addEventListener) motion.addEventListener("change", reset);
})();
