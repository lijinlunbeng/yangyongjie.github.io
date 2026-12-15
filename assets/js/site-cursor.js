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

  function jitter(base, spread, decimals) {
    var val = base + (Math.random() * 2 - 1) * spread;
    return val.toFixed(decimals);
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function sampleReading(target) {
    var el = target instanceof Element ? target : null;

    if (el && el.closest("[data-resonant-name]")) {
      return pick([
        { label: jitter(40.0, 0.3, 1) + " kHz", kind: "freq" },
        { label: "+" + jitter(3.30, 0.03, 2) + " Vpp", kind: "volt" },
        { label: jitter(0.11, 0.04, 2) + " Ω", kind: "ohm" },
        { label: jitter(18.5, 0.4, 1) + " kHz", kind: "freq" }
      ]);
    }

    if (el && el.closest(".figure-zoom, .bench-card, img")) {
      return pick([
        { label: jitter(20.4, 0.5, 1) + " kHz", kind: "freq" },
        { label: jitter(1.24, 0.14, 2) + " mVpp", kind: "volt" },
        { label: "−" + jitter(42.6, 1.4, 1) + " dBV", kind: "freq" },
        { label: jitter(47.0, 0.8, 1) + " kΩ", kind: "ohm" },
        { label: jitter(38.4, 2.2, 1) + " µA", kind: "amp" },
        { label: jitter(12.6, 0.6, 1) + " pF", kind: "ohm" }
      ]);
    }

    if (el && el.closest('a, button, [role="button"], [role="link"]')) {
      return pick([
        { label: jitter(3.30, 0.03, 2) + " V", kind: "volt" },
        { label: jitter(5.00, 0.04, 2) + " V", kind: "volt" },
        { label: jitter(1.80, 0.02, 2) + " V", kind: "volt" },
        { label: jitter(0.14, 0.05, 2) + " Ω", kind: "ohm" },
        { label: jitter(14.2, 1.1, 1) + " mA", kind: "amp" }
      ]);
    }

    return pick([
      { label: jitter(3.29, 0.04, 2) + " V", kind: "volt" },
      { label: jitter(1.81, 0.03, 2) + " V", kind: "volt" },
      { label: jitter(0.42, 0.09, 2) + " mV", kind: "volt" },
      { label: jitter(10.0, 0.2, 1) + " kΩ", kind: "ohm" },
      { label: jitter(470, 6, 0) + " Ω", kind: "ohm" },
      { label: jitter(2.20, 0.06, 2) + " kΩ", kind: "ohm" },
      { label: jitter(18.6, 1.6, 1) + " mA", kind: "amp" },
      { label: jitter(62.4, 3.5, 1) + " µA", kind: "amp" },
      { label: jitter(100, 2, 0) + " nF", kind: "ohm" }
    ]);
  }

  function spawnReadout(x, y, target) {
    var reading = sampleReading(target);
    var tag = document.createElement("span");
    tag.className = "yy-probe-readout yy-probe-readout--" + reading.kind;
    tag.setAttribute("aria-hidden", "true");

    var dot = document.createElement("span");
    dot.className = "yy-probe-readout__dot";
    var val = document.createElement("span");
    val.textContent = reading.label;
    tag.appendChild(dot);
    tag.appendChild(val);

    var clampedX = Math.max(14, Math.min(window.innerWidth - 96, x + 14));
    var clampedY = Math.max(24, Math.min(window.innerHeight - 28, y - 16));
    tag.style.left = clampedX + "px";
    tag.style.top = clampedY + "px";

    document.body.appendChild(tag);
    tag.addEventListener("animationend", function () {
      tag.remove();
    }, { once: true });
    window.setTimeout(function () {
      if (tag.parentNode) tag.remove();
    }, 1100);
  }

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

    spawnReadout(event.clientX, event.clientY, event.target);
  }, { passive: true });

  window.addEventListener("pointerup", function () {
    ring.classList.remove("is-pressed");
  }, { passive: true });
})();
