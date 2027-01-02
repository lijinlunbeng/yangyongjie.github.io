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

  // Recheck the menu when web fonts load or the overflow button takes up space.
  var nav = document.querySelector(".is-home .greedy-nav");
  if (nav && window.ResizeObserver && typeof window.updateNav === "function") {
    var visibleLinks = nav.querySelector(".visible-links");
    var menuButton = nav.querySelector("button");
    var menuSize = new ResizeObserver(function () {
      if (visibleLinks.offsetWidth + menuButton.offsetWidth > nav.clientWidth) {
        window.requestAnimationFrame(window.updateNav);
      }
    });
    menuSize.observe(visibleLinks);
    menuSize.observe(menuButton);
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

  /* 7. Resonant Acoustic-Trace Hero Name (standing-wave hover + travelling click pulse) */
  var resonant = document.querySelector("[data-resonant-name]");
  if (resonant && !reduceMotion) {
    var enWrap = resonant.querySelector("[data-resonant-text]");
    var zhWrap = resonant.querySelector("[data-resonant-zh]");
    var trackEl = resonant.querySelector("[data-resonant-track]");
    var pulseEl = resonant.querySelector("[data-resonant-pulse]");
    var lineEl = resonant.querySelector(".ww-resonant__line");
    var glyphNodes = [];

    function splitIntoGlyphs(el, text) {
      el.textContent = "";
      Array.from(text).forEach(function (ch) {
        var span = document.createElement("span");
        span.className = ch === " " ? "ww-resonant__char ww-resonant__char--space" : "ww-resonant__char";
        span.setAttribute("aria-hidden", "true");
        span.textContent = ch === " " ? "\u00A0" : ch;
        el.appendChild(span);
        if (ch !== " ") glyphNodes.push({ el: span, y: 0, vy: 0, glow: 0 });
      });
    }

    if (enWrap) splitIntoGlyphs(enWrap, enWrap.getAttribute("data-resonant-text") || enWrap.textContent);
    if (zhWrap) splitIntoGlyphs(zhWrap, zhWrap.textContent.trim());

    var pointerActive = false;
    var pointerX = 0;
    var waveOriginX = 0;
    var waveStart = -1;
    var nameRaf = 0;

    function triggerTracePulse() {
      if (!pulseEl) return;
      pulseEl.classList.remove("is-firing");
      void pulseEl.offsetWidth;
      pulseEl.classList.add("is-firing");
    }

    function stepName(now) {
      nameRaf = 0;
      var activeEnergy = 0;
      var waveAge = waveStart >= 0 ? (now - waveStart) / 1000 : -1;
      if (waveAge > 1.35) {
        waveStart = -1;
        waveAge = -1;
      }

      glyphNodes.forEach(function (g) {
        var rect = g.el.getBoundingClientRect();
        var cx = rect.left + rect.width * 0.5;
        var targetY = 0;
        var targetGlow = 0;

        if (pointerActive) {
          var dx = cx - pointerX;
          var env = Math.exp(-(dx * dx) / (2 * 64 * 64));
          targetY -= env * 6.5;
          targetGlow = Math.max(targetGlow, env);
        }

        if (waveAge >= 0) {
          var dist = Math.abs(cx - waveOriginX);
          var front = waveAge * 520;
          var delta = dist - front;
          var packet = Math.exp(-(delta * delta) / (2 * 56 * 56)) * Math.exp(-waveAge * 2.2);
          var ripple = Math.cos(delta * 0.055) * packet;
          targetY -= ripple * 9.5;
          targetGlow = Math.max(targetGlow, Math.abs(packet) * 1.15);
        }

        var force = (targetY - g.y) * 0.24;
        g.vy = (g.vy + force) * 0.72;
        g.y += g.vy;
        g.glow += (targetGlow - g.glow) * 0.22;

        if (Math.abs(g.y) > 0.04 || Math.abs(g.vy) > 0.04 || g.glow > 0.02) {
          activeEnergy += 1;
          var scale = 1 + Math.min(0.04, g.glow * 0.036);
          g.el.style.transform = "translate3d(0, " + g.y.toFixed(2) + "px, 0) scale(" + scale.toFixed(3) + ")";
          if (g.glow > 0.08) {
            var mix = Math.min(1, g.glow);
            g.el.style.color = "color-mix(in srgb, var(--ww-ink) " + Math.round((1 - mix * 0.75) * 100) + "%, var(--ww-accent))";
          } else {
            g.el.style.removeProperty("color");
          }
        } else {
          g.y = 0;
          g.vy = 0;
          g.glow = 0;
          g.el.style.removeProperty("transform");
          g.el.style.removeProperty("color");
        }
      });

      if (pointerActive || waveAge >= 0 || activeEnergy > 0) {
        nameRaf = window.requestAnimationFrame(stepName);
      }
    }

    function wakeName() {
      if (!nameRaf) nameRaf = window.requestAnimationFrame(stepName);
    }

    resonant.addEventListener("pointermove", function (event) {
      if (event.pointerType !== "mouse") return;
      pointerActive = true;
      pointerX = event.clientX;
      resonant.classList.add("is-excited");
      if (trackEl && lineEl) {
        var lr = lineEl.getBoundingClientRect();
        var rel = Math.max(0, Math.min(lr.width, event.clientX - lr.left));
        trackEl.style.transform = "translate3d(" + rel.toFixed(1) + "px, 0, 0)";
      }
      wakeName();
    }, { passive: true });

    resonant.addEventListener("pointerleave", function () {
      pointerActive = false;
      resonant.classList.remove("is-excited");
      wakeName();
    });

    resonant.addEventListener("click", function (event) {
      waveOriginX = event.clientX || resonant.getBoundingClientRect().left;
      waveStart = performance.now();
      triggerTracePulse();
      wakeName();
    });

    // Single gentle startup harmonic sweep right after the trace draws
    window.setTimeout(function () {
      var r = resonant.getBoundingClientRect();
      if (r.width > 0) {
        waveOriginX = r.left + 8;
        waveStart = performance.now();
        triggerTracePulse();
        wakeName();
      }
    }, 380);
  }
})();

/* Keep controls outside the frame so the burned-in captions stay visible. */
(function () {
  var film = document.querySelector("[data-research-film]");
  if (!film) return;
  var video = film.querySelector("video");
  var bar = film.querySelector(".ww-film-bar");
  var play = bar.querySelector("[data-play]");
  var audio = bar.querySelector("[data-sound]");
  var expand = bar.querySelector("[data-expand]");
  var seek = bar.querySelector("input");
  var elapsed = bar.querySelector(".ww-film-time");
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function sync() {
    play.setAttribute("aria-label", video.paused ? "Play" : "Pause");
    var soundAction = video.muted ? "Unmute" : "Mute";
    audio.setAttribute("aria-label", soundAction);
    audio.querySelector("span").textContent = soundAction;
  }

  function start() {
    video.play().catch(sync);
  }

  function toggle() {
    if (video.paused) start();
    else video.pause();
  }

  function fullscreenControls() {
    video.controls = document.fullscreenElement === video || !!video.webkitDisplayingFullscreen;
  }

  video.controls = false;
  video.muted = true;
  bar.hidden = false;
  sync();
  play.addEventListener("click", toggle);
  video.addEventListener("click", function () {
    if (!video.controls) toggle();
  });
  audio.addEventListener("click", function () {
    video.muted = !video.muted;
    if (!video.muted && video.paused) start();
    sync();
  });
  ["play", "pause", "volumechange"].forEach(function (event) {
    video.addEventListener(event, sync);
  });
  video.addEventListener("loadedmetadata", function () {
    seek.max = video.duration;
  });
  function showPosition() {
    var seconds = Math.floor(seek.valueAsNumber);
    seek.style.setProperty("--played", (100 * seek.valueAsNumber / seek.max) + "%");
    seek.setAttribute("aria-valuetext", seek.value + " seconds");
    if (elapsed) elapsed.textContent = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  }
  video.addEventListener("timeupdate", function () {
    seek.value = video.currentTime;
    showPosition();
  });
  seek.addEventListener("input", function () {
    video.currentTime = seek.valueAsNumber;
    showPosition();
  });
  expand.addEventListener("click", function () {
    if (video.requestFullscreen && document.fullscreenEnabled) {
      video.requestFullscreen().catch(function () { window.open(video.src, "_blank", "noopener"); });
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else {
      window.open(video.src, "_blank", "noopener");
    }
  });
  document.addEventListener("fullscreenchange", fullscreenControls);
  video.addEventListener("webkitbeginfullscreen", fullscreenControls);
  video.addEventListener("webkitendfullscreen", fullscreenControls);
  if (motion.addEventListener) {
    motion.addEventListener("change", function () {
      if (motion.matches) video.pause();
    });
  }
  if (!motion.matches) {
    video.autoplay = true;
    start();
  }
})();
