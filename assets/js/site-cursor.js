(function () {
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduceMotion || document.documentElement.dataset.yyCursorReady) return;
  document.documentElement.dataset.yyCursorReady = "1";

  var INTERACTIVE_SELECTOR = 'a, button, summary, [role="button"], [role="link"], [data-resonant-name], .figure-zoom, .bench-card';

  var ring = document.createElement("div");
  ring.className = "yy-sonar-ring";
  ring.setAttribute("aria-hidden", "true");
  document.body.appendChild(ring);

  var mouseX = -100;
  var mouseY = -100;
  var ringX = -100;
  var ringY = -100;
  var visible = false;
  var rafId = 0;

  function tick() {
    rafId = 0;
    ringX += (mouseX - ringX) * 0.22;
    ringY += (mouseY - ringY) * 0.22;
    ring.style.transform = "translate3d(" + ringX.toFixed(1) + "px, " + ringY.toFixed(1) + "px, 0)";
    if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function schedule() {
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  }

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType !== "mouse") return;
    mouseX = event.clientX;
    mouseY = event.clientY;
    if (!visible) {
      ringX = mouseX;
      ringY = mouseY;
      visible = true;
      ring.classList.add("is-visible");
    }
    var target = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;
    ring.classList.toggle("is-target", Boolean(target));
    schedule();
  }, { passive: true });

  document.addEventListener("pointerleave", function () {
    visible = false;
    ring.classList.remove("is-visible", "is-target");
  });

  window.addEventListener("pointerdown", function (event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    ring.classList.add("is-pressed");

    var ping = document.createElement("span");
    ping.className = "yy-sonar-ping";
    ping.setAttribute("aria-hidden", "true");
    ping.style.left = event.clientX + "px";
    ping.style.top = event.clientY + "px";
    document.body.appendChild(ping);
    ping.addEventListener("animationend", function () {
      ping.remove();
    }, { once: true });
    window.setTimeout(function () {
      if (ping.parentNode) ping.remove();
    }, 600);
  }, { passive: true });

  window.addEventListener("pointerup", function () {
    ring.classList.remove("is-pressed");
  }, { passive: true });
})();
