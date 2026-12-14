(function () {
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Sticky masthead scroll state */
  var masthead = document.querySelector(".masthead");
  if (masthead) {
    function syncHeader() {
      masthead.classList.toggle("is-scrolled", window.scrollY > 18);
    }
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* 2. Living ambient light stage (subtle cursor + scroll drift) */
  var stage = document.querySelector("[data-ambient-stage]");
  if (stage && !reduceMotion) {
    var layers = Array.from(stage.querySelectorAll("[data-parallax]"));
    var targetX = 0;
    var targetY = 0;
    var raf = 0;

    function renderStage() {
      raf = 0;
      var scrollRatio = Math.min(1, window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
      layers.forEach(function (layer) {
        var factor = parseFloat(layer.getAttribute("data-parallax")) || 1;
        var tx = targetX * 22 * factor;
        var ty = (targetY * 18 - scrollRatio * 34) * factor;
        layer.style.setProperty("--tx", tx.toFixed(1) + "px");
        layer.style.setProperty("--ty", ty.toFixed(1) + "px");
      });
    }

    function scheduleStage() {
      if (!raf) raf = window.requestAnimationFrame(renderStage);
    }

    window.addEventListener("pointermove", function (event) {
      if (event.pointerType !== "mouse") return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      scheduleStage();
    }, { passive: true });

    window.addEventListener("scroll", scheduleStage, { passive: true });
    scheduleStage();
  }

  /* 3. Sliding glass pill indicator helper */
  function initPillGroup(group, onSelect) {
    var indicator = group.querySelector("[data-pill-indicator]");
    var buttons = Array.from(group.querySelectorAll("button"));
    if (!indicator || !buttons.length) return null;

    function moveIndicator(button, instant) {
      var groupRect = group.getBoundingClientRect();
      var rect = button.getBoundingClientRect();
      if (!rect.width) return;
      if (instant) indicator.style.transition = "none";
      indicator.style.width = rect.width + "px";
      indicator.style.height = rect.height + "px";
      indicator.style.transform = "translate3d(" + (rect.left - groupRect.left) + "px, " + (rect.top - groupRect.top) + "px, 0)";
      indicator.style.opacity = "1";
      group.classList.add("is-pill-ready");
      if (instant) {
        indicator.getBoundingClientRect();
        indicator.style.removeProperty("transition");
      }
    }

    function activate(button, instant) {
      buttons.forEach(function (btn) {
        var active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      moveIndicator(button, instant);
      if (onSelect) onSelect(button);
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        activate(button, false);
      });
    });

    var current = group.querySelector("button.is-active") || buttons[0];
    window.requestAnimationFrame(function () {
      moveIndicator(current, true);
    });
    window.addEventListener("resize", function () {
      var active = group.querySelector("button.is-active") || buttons[0];
      moveIndicator(active, true);
    });

    return { activate: activate };
  }

  /* 4. Homepage Work filter */
  var workSection = document.querySelector("[data-work-section]");
  if (workSection) {
    var workGroup = workSection.querySelector("[data-pill-group]");
    var rows = Array.from(workSection.querySelectorAll("[data-project-row]"));
    if (workGroup && rows.length) {
      initPillGroup(workGroup, function (button) {
        var filter = button.getAttribute("data-filter") || "all";
        rows.forEach(function (row) {
          var tags = (row.getAttribute("data-tags") || "").split(/\s+/);
          var match = filter === "all" || tags.indexOf(filter) !== -1;
          row.hidden = !match;
          if (match) row.classList.add("is-visible");
        });
      });
    }
  }

  /* 5. Real-photo switcher (e.g., Asclepius Setup <-> Interface PCB) */
  document.querySelectorAll("[data-media-switcher]").forEach(function (root) {
    var trigger = root.querySelector("[data-media-trigger]");
    var img = root.querySelector("[data-media-img]");
    var caption = root.querySelector("[data-media-caption]");
    var buttons = Array.from(root.querySelectorAll("[data-switch-src]"));
    if (!trigger || !img || !buttons.length) return;

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var src = button.getAttribute("data-switch-src");
        var alt = button.getAttribute("data-switch-alt") || "";
        var cap = button.getAttribute("data-switch-caption") || "";
        img.src = src;
        img.alt = alt;
        trigger.setAttribute("data-full", src);
        if (caption) caption.textContent = cap;
        buttons.forEach(function (btn) {
          var active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });
      });
    });
  });

  /* 6. Gentle scroll reveal */
  var reveals = Array.from(document.querySelectorAll("[data-reveal]"));
  if (reveals.length && !reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("has-reveal");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* 7. Interactive Lab Bench (/bench/) */
  var bench = document.querySelector("[data-bench]");
  if (bench) {
    var benchStage = bench.querySelector("[data-bench-stage]");
    var cards = Array.from(bench.querySelectorAll("[data-bench-item]"));
    var benchFilterGroup = bench.querySelector("[data-pill-group]");
    var tidyBtn = bench.querySelector("[data-bench-tidy]");
    var scatterBtn = bench.querySelector("[data-bench-scatter]");
    var inspector = bench.querySelector("[data-bench-inspector]");
    var inspectorClose = bench.querySelector("[data-inspector-close]");
    var inspectorImg = bench.querySelector("[data-inspector-img]");
    var inspectorMeta = bench.querySelector("[data-inspector-meta]");
    var inspectorTitle = bench.querySelector("[data-inspector-title]");
    var inspectorNote = bench.querySelector("[data-inspector-note]");
    var inspectorLink = bench.querySelector("[data-inspector-link]");

    var topZ = 10;
    var isTidied = false;
    var activeFilter = "all";
    var lastFocused = null;

    function isDesktopBench() {
      return window.innerWidth > 760;
    }

    function setCardPos(card, x, y, rot, w) {
      card.style.setProperty("--x", Math.round(x) + "px");
      card.style.setProperty("--y", Math.round(y) + "px");
      card.style.setProperty("--rot", rot + "deg");
      if (w) card.style.setProperty("--card-w", Math.round(w) + "px");
      card.dataset.curX = String(x);
      card.dataset.curY = String(y);
    }

    function layoutScatter() {
      isTidied = false;
      if (tidyBtn) tidyBtn.setAttribute("aria-pressed", "false");
      if (!isDesktopBench()) return;
      var stageW = benchStage.clientWidth;
      var stageH = 820;
      benchStage.style.minHeight = stageH + "px";
      cards.forEach(function (card) {
        var initW = Math.min(parseFloat(card.dataset.initW) || 280, Math.max(230, stageW * 0.28));
        var px = (parseFloat(card.dataset.initX) || 5) / 100 * Math.max(240, stageW - initW - 44) + 22;
        var py = (parseFloat(card.dataset.initY) || 5) / 100 * (stageH - 235) + 20;
        var rot = parseFloat(card.dataset.initRot) || 0;
        setCardPos(card, px, py, rot, initW);
      });
    }

    function layoutTidy() {
      isTidied = true;
      if (tidyBtn) tidyBtn.setAttribute("aria-pressed", "true");
      if (!isDesktopBench()) return;
      var visible = cards.filter(function (c) { return !c.hidden; });
      var stageW = benchStage.clientWidth;
      var pad = 24;
      var gap = 20;
      var cols = stageW >= 960 ? 3 : 2;
      var colW = (stageW - pad * 2 - gap * (cols - 1)) / cols;
      var rowH = 224;
      visible.forEach(function (card, idx) {
        var col = idx % cols;
        var row = Math.floor(idx / cols);
        setCardPos(card, pad + col * (colW + gap), pad + row * (rowH + gap), 0, colW);
      });
      var rowsCount = Math.max(1, Math.ceil(visible.length / cols));
      benchStage.style.minHeight = Math.max(460, pad * 2 + rowsCount * rowH + (rowsCount - 1) * gap) + "px";
    }

    function openInspector(card) {
      if (!inspector) return;
      lastFocused = card;
      inspectorImg.src = card.dataset.image || "";
      inspectorImg.alt = card.dataset.alt || "";
      inspectorMeta.textContent = (card.dataset.code || "") + " · " + (card.dataset.venue || "");
      inspectorTitle.textContent = card.dataset.title || "";
      inspectorNote.textContent = card.dataset.note || "";
      inspectorLink.href = card.dataset.link || "#";
      inspectorLink.textContent = (card.dataset.linkLabel || "Open project") + " ↗";
      inspector.hidden = false;
      document.body.classList.add("lightbox-open");
      if (inspectorClose) inspectorClose.focus();
    }

    function closeInspector() {
      if (!inspector || inspector.hidden) return;
      inspector.hidden = true;
      document.body.classList.remove("lightbox-open");
      if (lastFocused) lastFocused.focus();
    }

    cards.forEach(function (card) {
      var dragging = false;
      var moved = false;
      var startX = 0;
      var startY = 0;
      var origX = 0;
      var origY = 0;

      card.addEventListener("pointerdown", function (event) {
        if (!isDesktopBench() || event.button !== 0) return;
        dragging = true;
        moved = false;
        topZ += 1;
        card.style.zIndex = String(topZ);
        startX = event.clientX;
        startY = event.clientY;
        origX = parseFloat(card.dataset.curX) || 0;
        origY = parseFloat(card.dataset.curY) || 0;
        card.classList.add("is-dragging");
        card.setPointerCapture(event.pointerId);
      });

      card.addEventListener("pointermove", function (event) {
        if (!dragging) return;
        var dx = event.clientX - startX;
        var dy = event.clientY - startY;
        if (Math.hypot(dx, dy) > 5) moved = true;
        var maxX = Math.max(0, benchStage.clientWidth - card.offsetWidth - 8);
        var maxY = Math.max(0, benchStage.clientHeight - card.offsetHeight - 8);
        var nx = Math.min(maxX, Math.max(8, origX + dx));
        var ny = Math.min(maxY, Math.max(8, origY + dy));
        setCardPos(card, nx, ny, 0);
      });

      function endDrag(event) {
        if (!dragging) return;
        dragging = false;
        card.classList.remove("is-dragging");
        if (card.hasPointerCapture(event.pointerId)) {
          card.releasePointerCapture(event.pointerId);
        }
        if (!moved) {
          openInspector(card);
        }
      }

      card.addEventListener("pointerup", endDrag);
      card.addEventListener("pointercancel", endDrag);

      card.addEventListener("click", function () {
        if (!isDesktopBench()) openInspector(card);
      });

      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openInspector(card);
        }
      });
    });

    if (benchFilterGroup) {
      initPillGroup(benchFilterGroup, function (button) {
        activeFilter = button.getAttribute("data-bench-filter") || "all";
        cards.forEach(function (card) {
          var match = activeFilter === "all" || card.dataset.category === activeFilter;
          card.hidden = !match;
        });
        if (isTidied || activeFilter !== "all") {
          layoutTidy();
        } else {
          layoutScatter();
        }
      });
    }

    if (tidyBtn) tidyBtn.addEventListener("click", layoutTidy);
    if (scatterBtn) scatterBtn.addEventListener("click", layoutScatter);
    if (inspectorClose) inspectorClose.addEventListener("click", closeInspector);
    if (inspector) {
      inspector.addEventListener("click", function (event) {
        if (event.target === inspector) closeInspector();
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeInspector();
    });

    layoutScatter();
    window.addEventListener("resize", function () {
      if (isTidied) layoutTidy(); else layoutScatter();
    });
  }
})();
