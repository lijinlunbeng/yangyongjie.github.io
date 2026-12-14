(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-gesture-demo]").forEach(function (demo) {
    var dial = demo.querySelector("[data-gesture-range]");
    var needle = demo.querySelector("[data-gesture-needle]");
    var readout = demo.querySelector("[data-gesture-value]");
    if (!dial || !needle || !readout) return;

    function updateGesture() {
      var value = dial.valueAsNumber;
      var angle = -135 + 270 * value / 100;
      needle.setAttribute("transform", "rotate(" + angle + " 48 48)");
      readout.textContent = value + "%";
      dial.setAttribute("aria-valuetext", value + " percent");
    }

    dial.addEventListener("input", updateGesture);
    updateGesture();
    demo.hidden = false;
  });

  document.querySelectorAll("[data-principle]").forEach(function (root) {
    var button = root.querySelector(".principle__pause");
    if (!button) return;
    if (reduceMotion) {
      root.classList.add("is-static");
      button.hidden = true;
      return;
    }
    button.addEventListener("click", function () {
      var paused = root.classList.toggle("is-paused");
      button.setAttribute("aria-pressed", paused ? "true" : "false");
      button.textContent = paused ? "Play" : "Pause";
    });
  });

  var zoomButtons = document.querySelectorAll(".figure-zoom");
  if (!zoomButtons.length) return;

  var dialog = document.createElement("div");
  dialog.className = "lightbox";
  dialog.hidden = true;
  dialog.innerHTML = '<button type="button" class="lightbox__close">Close</button><img alt="" width="1200" height="800">';
  document.body.appendChild(dialog);

  var image = dialog.querySelector("img");
  var closeButton = dialog.querySelector(".lightbox__close");
  var lastTrigger = null;

  function closeLightbox() {
    dialog.hidden = true;
    document.body.classList.remove("lightbox-open");
    image.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
  }

  function openLightbox(trigger) {
    var source = trigger.querySelector("img");
    if (!source) return;
    lastTrigger = trigger;
    image.src = trigger.getAttribute("data-full") || source.currentSrc || source.src;
    image.alt = source.alt;
    image.width = source.naturalWidth || source.width;
    image.height = source.naturalHeight || source.height;
    dialog.hidden = false;
    document.body.classList.add("lightbox-open");
    closeButton.focus();
  }

  zoomButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      openLightbox(button);
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeLightbox();
  });
  document.addEventListener("keydown", function (event) {
    if (dialog.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    }
  });
})();
