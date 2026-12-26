/* ==========================================================================
   GSWebIT — GSAP 3.15.1 Motion Architecture
   Applies: gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins,
            gsap-utils, gsap-performance
   ========================================================================== */

(() => {
  "use strict";

  // 1. Register all GSAP plugins once before first use
  gsap.registerPlugin(
    ScrollTrigger,
    ScrollToPlugin,
    SplitText,
    Flip,
    DrawSVGPlugin,
    MotionPathPlugin,
    ScrambleTextPlugin,
    CustomEase,
    Draggable,
    InertiaPlugin
  );

  // Signature easing curve & global defaults
  CustomEase.create("gsStudio", "0.16, 1, 0.3, 1");
  gsap.defaults({ duration: 0.7, ease: "gsStudio" });

  // ========================================================================
  // Theme Toggle (Exact Light / Dark Brand Palette)
  // ========================================================================
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const rootEl = document.documentElement;

  const setThemeIcon = (isDark) => {
    if (!themeIcon) return;
    themeIcon.innerHTML = isDark
      ? '<circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>';
  };

  const savedTheme = localStorage.getItem("gswebit-theme");
  const initialDark = savedTheme === "dark";
  if (initialDark) rootEl.setAttribute("data-theme", "dark");
  setThemeIcon(initialDark);

  themeBtn?.addEventListener("click", () => {
    const isDark = rootEl.getAttribute("data-theme") === "dark";
    if (isDark) {
      rootEl.removeAttribute("data-theme");
      localStorage.setItem("gswebit-theme", "light");
    } else {
      rootEl.setAttribute("data-theme", "dark");
      localStorage.setItem("gswebit-theme", "dark");
    }
    setThemeIcon(!isDark);
  });

  // ========================================================================
  // Mobile Menu Toggle
  // ========================================================================
  const burger = document.getElementById("burger");
  const mnav = document.getElementById("mnav");

  const closeMobileNav = () => {
    if (!mnav || !burger) return;
    mnav.hidden = true;
    burger.setAttribute("aria-expanded", "false");
  };

  burger?.addEventListener("click", () => {
    const isOpen = !mnav.hidden;
    mnav.hidden = isOpen;
    burger.setAttribute("aria-expanded", String(!isOpen));
    if (!isOpen) {
      gsap.fromTo(
        mnav,
        { autoAlpha: 0, y: -12, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    }
  });

  // ========================================================================
  // Smooth Anchor Navigation (ScrollToPlugin)
  // ========================================================================
  gsap.utils.toArray('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      closeMobileNav();
      gsap.to(window, {
        duration: 0.9,
        scrollTo: { y: targetEl, offsetY: 82 },
        ease: "power3.inOut"
      });
    });
  });

  // ========================================================================
  // Header Shrink on Scroll
  // ========================================================================
  const siteHdr = document.getElementById("site-hdr");
  ScrollTrigger.create({
    start: "top -60",
    onEnter: () => siteHdr?.classList.add("scrolled"),
    onLeaveBack: () => siteHdr?.classList.remove("scrolled")
  });

  // ========================================================================
  // Top Scroll Progress Rail
  // ========================================================================
  gsap.to("#scroll-progress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.15
    }
  });

  // ========================================================================
  // MatchMedia: Responsive + Reduced Motion Accessibility
  // ========================================================================
  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 960px)",
      isMobile: "(max-width: 959px)",
      reduceMotion: "(prefers-reduced-motion: reduce)"
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions;

      if (reduceMotion) {
        gsap.set(".hero-el, .hero-blue-panel, .hero-hud, .batch-card, .rv, .process-step", {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1
        });
        return;
      }

      // --------------------------------------------------------------------
      // 1. Hero Choreographed Entrance Timeline (gsap-timeline + SplitText)
      // --------------------------------------------------------------------
      const heroTl = gsap.timeline({
        defaults: { ease: "gsStudio" }
      });

      heroTl
        .addLabel("start", 0)
        .from(
          ".hero-blue-panel",
          {
            scale: 0.92,
            y: 36,
            autoAlpha: 0,
            duration: 0.95
          },
          "start"
        )
        .from(
          ".hero-hud",
          {
            y: 24,
            scale: 0.88,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.65,
            ease: "back.out(1.6)"
          },
          "start+=0.35"
        )
        .from(
          ".hero-el",
          {
            y: 24,
            autoAlpha: 0,
            stagger: 0.09,
            duration: 0.7
          },
          "start+=0.15"
        );

      // SplitText headline masked line reveal (v3.13+ autoSplit pattern)
      const heroTitle = document.getElementById("hero-title");
      if (heroTitle) {
        SplitText.create(heroTitle, {
          type: "lines,words",
          mask: "lines",
          ignore: ".flip-slot",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              autoAlpha: 0,
              duration: 0.85,
              stagger: 0.09,
              ease: "power4.out"
            });
          }
        });
      }

      // 3D Text Flip-Switch Rotator (Hero H1 + Closing CTA)
      gsap.utils.toArray(".flip-slot").forEach((slot, slotIdx) => {
        const words = (slot.dataset.words || "")
          .split("|")
          .map((w) => w.trim())
          .filter(Boolean);
        if (words.length < 2) return;

        // Build stacked word spans in the same CSS grid cell for zero layout jump
        const firstClass = slot.querySelector(".flip-word")?.className || "flip-word";
        slot.innerHTML = words
          .map(
            (word, i) =>
              `<span class="${firstClass}"${i === 0 ? "" : ' aria-hidden="true"'}>${word}</span>`
          )
          .join("");

        const wordEls = gsap.utils.toArray(".flip-word", slot);
        gsap.set(wordEls, { autoAlpha: 0, rotationX: -90, yPercent: 55 });
        gsap.set(wordEls[0], { autoAlpha: 1, rotationX: 0, yPercent: 0 });

        let activeIndex = 0;
        const holdDuration = slotIdx === 0 ? 2.4 : 2.9;

        const flipNext = () => {
          const current = wordEls[activeIndex];
          const nextIndex = (activeIndex + 1) % wordEls.length;
          const next = wordEls[nextIndex];

          const flipTl = gsap.timeline({
            onComplete: () => {
              activeIndex = nextIndex;
              gsap.delayedCall(holdDuration, flipNext);
            }
          });

          flipTl
            .to(
              current,
              {
                rotationX: 90,
                yPercent: -55,
                autoAlpha: 0,
                duration: 0.5,
                ease: "power3.in"
              },
              0
            )
            .fromTo(
              next,
              {
                rotationX: -90,
                yPercent: 55,
                autoAlpha: 0
              },
              {
                rotationX: 0,
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.6,
                ease: "back.out(1.4)"
              },
              0.18
            );
        };

        gsap.delayedCall(slotIdx === 0 ? 1.8 : 2.3, flipNext);
      });

      // ScrambleText micro-decode on launch offer badge
      const scrambleEl = document.querySelector(".scramble-label");
      if (scrambleEl) {
        const finalTxt = scrambleEl.dataset.text || scrambleEl.textContent;
        gsap.to(scrambleEl, {
          duration: 1.2,
          delay: 0.4,
          scrambleText: {
            text: finalTxt,
            chars: "01%$GSWEB",
            revealDelay: 0.25,
            speed: 0.6
          }
        });
      }

      // Subtle floating motion on hero HUD chips
      gsap.to(".hud-top", {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(".hud-bottom", {
        y: 8,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Scroll parallax depth on hero photo
      gsap.to("#hero-photo", {
        yPercent: 10,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // --------------------------------------------------------------------
      // 2. Infinite Marquee Loop (gsap.utils.wrap style seamless motion)
      // --------------------------------------------------------------------
      const marqueeTrack = document.getElementById("marquee-track");
      if (marqueeTrack) {
        const marqueeTween = gsap.to(marqueeTrack, {
          xPercent: -50,
          duration: 24,
          ease: "none",
          repeat: -1
        });

        // Velocity-aware speed boost tied to page scroll direction
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate(self) {
            const vel = gsap.utils.clamp(-4, 4, self.getVelocity() / 600);
            const targetScale = 1 + Math.abs(vel);
            gsap.to(marqueeTween, {
              timeScale: self.direction === -1 ? -targetScale : targetScale,
              duration: 0.35,
              overwrite: "auto"
            });
          }
        });
      }

      // --------------------------------------------------------------------
      // 3. DrawSVG Speed Gauge in Problem Section
      // --------------------------------------------------------------------
      gsap.from("#gauge-arc", {
        drawSVG: "0%",
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gauge-card",
          start: "top 82%",
          once: true
        }
      });

      gsap.from("#gauge-accent", {
        drawSVG: "0%",
        duration: 0.9,
        delay: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".gauge-card",
          start: "top 82%",
          once: true
        }
      });

      // --------------------------------------------------------------------
      // 4. ScrollTrigger.batch() Staggered Card Reveals
      // --------------------------------------------------------------------
      gsap.set(".batch-card", { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(".batch-card", {
        start: "top 86%",
        interval: 0.1,
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.72,
            ease: "gsStudio",
            overwrite: true
          });
        }
      });

      gsap.utils.toArray(".rv").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 26,
          duration: 0.75,
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });

      // --------------------------------------------------------------------
      // 5. Templates Gallery — Pinned Horizontal Scroll (Desktop) / Draggable (Mobile)
      // --------------------------------------------------------------------
      const tplViewport = document.getElementById("tpl-viewport");
      const tplTrack = document.getElementById("tpl-track");

      if (tplViewport && tplTrack) {
        if (isDesktop) {
          const getScrollDist = () => Math.max(0, tplTrack.scrollWidth - window.innerWidth + 80);

          const horizTween = gsap.to(tplTrack, {
            x: () => -getScrollDist(),
            ease: "none",
            scrollTrigger: {
              trigger: "#templates",
              pin: true,
              scrub: 0.8,
              start: "top top",
              end: () => "+=" + getScrollDist(),
              invalidateOnRefresh: true
            }
          });

          // Subtle scale emphasis linked via containerAnimation
          gsap.utils.toArray(".tpl-card").forEach((card) => {
            gsap.fromTo(
              card,
              { scale: 0.94, opacity: 0.78 },
              {
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  containerAnimation: horizTween,
                  trigger: card,
                  start: "left 90%",
                  end: "center center",
                  scrub: true
                }
              }
            );
          });
        } else {
          // Mobile/tablet tactile drag + inertia
          Draggable.create(tplTrack, {
            type: "x",
            inertia: true,
            edgeResistance: 0.75,
            bounds: {
              minX: () => Math.min(0, tplViewport.clientWidth - tplTrack.scrollWidth - 24),
              maxX: 0
            }
          });
        }
      }

      // --------------------------------------------------------------------
      // 6. Process Roadmap — DrawSVG + MotionPath Beacon Scrubbed to Scroll
      // --------------------------------------------------------------------
      const processWrap = document.getElementById("process-wrap");
      const processPath = document.getElementById("process-path-draw");
      const processBeacon = document.getElementById("process-beacon");

      if (processWrap && processPath && processBeacon && isDesktop) {
        gsap.set(processPath, { drawSVG: "0%" });

        const procTl = gsap.timeline({
          scrollTrigger: {
            trigger: processWrap,
            start: "top 72%",
            end: "bottom 65%",
            scrub: 0.6
          }
        });

        procTl
          .to(processPath, { drawSVG: "100%", ease: "none" }, 0)
          .to(
            processBeacon,
            {
              motionPath: {
                path: processPath,
                align: processPath,
                alignOrigin: [0.5, 0.5]
              },
              ease: "none"
            },
            0
          );
      }

      // Process steps staggered slide-in
      gsap.utils.toArray(".process-step").forEach((step, idx) => {
        gsap.from(step, {
          autoAlpha: 0,
          x: isDesktop ? (idx % 2 === 0 ? -36 : 36) : 0,
          y: isDesktop ? 0 : 24,
          duration: 0.75,
          scrollTrigger: {
            trigger: step,
            start: "top 86%",
            once: true
          }
        });
      });

      // --------------------------------------------------------------------
      // 7. High-Performance quickTo() Interactions (Magnetic Buttons + 3D Tilt)
      // --------------------------------------------------------------------
      if (isDesktop) {
        // Magnetic CTA buttons
        gsap.utils.toArray(".magnetic").forEach((btn) => {
          const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
          const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

          btn.addEventListener("pointermove", (e) => {
            const rect = btn.getBoundingClientRect();
            const relX = gsap.utils.clamp(-10, 10, (e.clientX - rect.left - rect.width / 2) * 0.25);
            const relY = gsap.utils.clamp(-8, 8, (e.clientY - rect.top - rect.height / 2) * 0.25);
            xTo(relX);
            yTo(relY);
          });

          btn.addEventListener("pointerleave", () => {
            xTo(0);
            yTo(0);
          });
        });

        // Hero Blue Panel interactive 3D tilt + HUD depth parallax
        const heroTilt = document.getElementById("hero-tilt-card");
        if (heroTilt) {
          const rxTo = gsap.quickTo(heroTilt, "rotationY", { duration: 0.5, ease: "power3.out" });
          const ryTo = gsap.quickTo(heroTilt, "rotationX", { duration: 0.5, ease: "power3.out" });
          const hudLayers = gsap.utils.toArray(".hero-hud", heroTilt).map((el) => ({
            depth: Number(el.dataset.depth || 18),
            xTo: gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" })
          }));

          heroTilt.addEventListener("pointermove", (e) => {
            const rect = heroTilt.getBoundingClientRect();
            const nx = gsap.utils.mapRange(0, rect.width, -1, 1, e.clientX - rect.left);
            const ny = gsap.utils.mapRange(0, rect.height, -1, 1, e.clientY - rect.top);
            rxTo(nx * 6);
            ryTo(-ny * 6);
            hudLayers.forEach((layer) => layer.xTo(nx * layer.depth * 0.45));
          });

          heroTilt.addEventListener("pointerleave", () => {
            rxTo(0);
            ryTo(0);
            hudLayers.forEach((layer) => layer.xTo(0));
          });
        }

        // Team founder cards subtle 3D hover tilt
        gsap.utils.toArray(".tilt-card").forEach((card) => {
          const rxTo = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3.out" });
          const ryTo = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3.out" });

          card.addEventListener("pointermove", (e) => {
            const rect = card.getBoundingClientRect();
            const nx = gsap.utils.mapRange(0, rect.width, -1, 1, e.clientX - rect.left);
            const ny = gsap.utils.mapRange(0, rect.height, -1, 1, e.clientY - rect.top);
            rxTo(nx * 4);
            ryTo(-ny * 4);
          });

          card.addEventListener("pointerleave", () => {
            rxTo(0);
            ryTo(0);
          });
        });
      }
    }
  );

  // ========================================================================
  // Services Bento Filter (GSAP Flip Plugin)
  // ========================================================================
  const filterBtns = gsap.utils.toArray(".filter-btn");
  const svcItems = gsap.utils.toArray(".svc-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      const state = Flip.getState(svcItems);
      svcItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });

      Flip.from(state, {
        duration: 0.55,
        ease: "gsStudio",
        scale: true,
        absolute: false,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.45 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.3 }),
        onComplete: () => ScrollTrigger.refresh()
      });
    });
  });

  // ========================================================================
  // Pricing 20% Launch Offer Toggle (Animated Number Interpolation)
  // ========================================================================
  const offerToggle = document.getElementById("offer-toggle");
  const priceNums = gsap.utils.toArray(".price-num");
  const priceStrikes = gsap.utils.toArray(".price-strike");

  offerToggle?.addEventListener("click", () => {
    const isPressed = offerToggle.getAttribute("aria-pressed") === "true";
    const nextState = !isPressed;
    offerToggle.setAttribute("aria-pressed", String(nextState));

    priceNums.forEach((el) => {
      const fromVal = Number(el.textContent.replace(/[^0-9]/g, "")) || Number(el.dataset.regular);
      const toVal = nextState ? Number(el.dataset.offer) : Number(el.dataset.regular);
      const proxy = { val: fromVal };
      gsap.to(proxy, {
        val: toVal,
        duration: 0.5,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = "$" + Math.round(proxy.val);
        }
      });
    });

    priceStrikes.forEach((el) => {
      gsap.to(el, {
        autoAlpha: nextState ? 1 : 0,
        duration: 0.25
      });
    });
  });

  // ========================================================================
  // FAQ Smooth Accordion + Show More Toggle
  // ========================================================================
  const faqItems = gsap.utils.toArray(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    const plus = item.querySelector(".faq-plus");

    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      // Close sibling items cleanly
      faqItems.forEach((other) => {
        if (other !== item && other.classList.contains("is-open")) {
          other.classList.remove("is-open");
          other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
          gsap.to(other.querySelector(".faq-panel"), { height: 0, duration: 0.35, ease: "power2.inOut" });
          gsap.to(other.querySelector(".faq-plus"), { rotation: 0, duration: 0.3 });
        }
      });

      if (isOpen) {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        gsap.to(panel, { height: 0, duration: 0.35, ease: "power2.inOut" });
        gsap.to(plus, { rotation: 0, duration: 0.3 });
      } else {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        gsap.to(panel, { height: "auto", duration: 0.42, ease: "power3.out" });
        gsap.to(plus, { rotation: 45, duration: 0.3 });
      }
    });
  });

  const faqMoreBtn = document.getElementById("faq-more-btn");
  faqMoreBtn?.addEventListener("click", () => {
    const extras = gsap.utils.toArray(".faq-item.is-extra");
    const expanded = faqMoreBtn.getAttribute("aria-expanded") === "true";
    faqMoreBtn.setAttribute("aria-expanded", String(!expanded));
    faqMoreBtn.textContent = expanded ? "Show More FAQs ↓" : "Show Fewer FAQs ↑";

    extras.forEach((el) => {
      el.style.display = expanded ? "none" : "block";
    });

    if (!expanded) {
      gsap.from(extras, {
        autoAlpha: 0,
        y: 16,
        stagger: 0.06,
        duration: 0.45,
        onComplete: () => ScrollTrigger.refresh()
      });
    } else {
      ScrollTrigger.refresh();
    }
  });

  // ========================================================================
  // Inquiry & Template Preview Modals
  // ========================================================================
  const inqModal = document.getElementById("inq-modal");
  const inqPkg = document.getElementById("inq-pkg");
  const inqForm = document.getElementById("inq-form");
  const inqSuccess = document.getElementById("inq-success");

  const previewModal = document.getElementById("preview-modal");
  const previewTitle = document.getElementById("preview-title");
  const previewCat = document.getElementById("preview-cat");
  const previewDesc = document.getElementById("preview-desc");
  const previewCta = document.getElementById("preview-cta");

  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
    gsap.to(modal, { autoAlpha: 1, duration: 0.25 });
    gsap.fromTo(
      modal.querySelector(".modal-box"),
      { y: 24, scale: 0.96, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.38, ease: "gsStudio" }
    );
  };

  const closeModal = (modal) => {
    if (!modal) return;
    gsap.to(modal.querySelector(".modal-box"), { y: 16, scale: 0.96, autoAlpha: 0, duration: 0.22 });
    gsap.to(modal, {
      autoAlpha: 0,
      duration: 0.25,
      onComplete: () => {
        modal.classList.remove("is-open");
        document.body.classList.remove("modal-open");
      }
    });
  };

  gsap.utils.toArray("[data-open-inq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMobileNav();
      const val = btn.dataset.openInq;
      if (inqPkg && val) {
        const match = Array.from(inqPkg.options).find((o) =>
          o.text.toLowerCase().includes(val.toLowerCase().split("(")[0].trim())
        );
        if (match) inqPkg.value = match.value;
      }
      if (inqForm && inqSuccess) {
        inqForm.hidden = false;
        inqSuccess.hidden = true;
      }
      openModal(inqModal);
    });
  });

  gsap.utils.toArray("[data-open-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [title, cat, desc] = (btn.dataset.openPreview || "").split("|");
      if (previewTitle) previewTitle.textContent = title || "Template Preview";
      if (previewCat) previewCat.textContent = cat || "Template";
      if (previewDesc) previewDesc.textContent = desc || "";
      if (previewCta) {
        previewCta.onclick = () => {
          closeModal(previewModal);
          setTimeout(() => {
            if (inqPkg) inqPkg.value = "Growth Multi-Page Website (Starting at $699)";
            openModal(inqModal);
          }, 260);
        };
      }
      openModal(previewModal);
    });
  });

  gsap.utils.toArray("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.closest(".modal-backdrop")));
  });

  gsap.utils.toArray(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.is-open").forEach(closeModal);
    }
  });

  inqForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    inqForm.hidden = true;
    inqSuccess.hidden = false;
    gsap.fromTo(inqSuccess, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4 });
  });

  // Refresh ScrollTrigger positions once fonts & images finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
