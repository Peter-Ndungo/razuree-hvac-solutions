(() => {
  "use strict";

  const WHATSAPP_NUMBER = "254712000000";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile navigation ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const head = document.querySelector(".site-head");

  const closeNav = () => {
    if (!nav || !burger) return;
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
  };

  if (nav && burger) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });

    window.matchMedia("(min-width: 901px)").addEventListener("change", closeNav);
  }

  /* ---------- scroll progress ---------- */
  const progress = document.querySelector(".scroll-progress span");
  let ticking = false;

  const paintProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.width = `${Math.min(ratio, 1) * 100}%`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking && progress) {
        ticking = true;
        requestAnimationFrame(paintProgress);
      }
    },
    { passive: true }
  );
  if (progress) paintProgress();

  /* ---------- reveal + count-up ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealTargets = document.querySelectorAll(
    [
      ".section__head",
      ".cards > .card",
      ".band .stat",
      ".why__intro",
      ".reasons > .reason",
      ".steps > .step",
      ".sectors__head",
      ".sectors__list > li",
      ".quotes > .quote",
      ".faq__intro",
      ".faq__list",
      ".contact__info > *",
      ".contact__form",
      ".hero__brands",
    ].join(",")
  );

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealTargets.forEach((el) => el.classList.add("reveal", "in"));
    document.querySelectorAll(".stat__num").forEach((el) => {
      el.firstChild.textContent = el.dataset.count || el.firstChild.textContent;
    });
  } else {
    revealTargets.forEach((el) => {
      const siblings = Array.from(el.parentElement.children);
      const index = siblings.indexOf(el);
      el.classList.add("reveal");
      el.style.setProperty("--d", `${Math.min(index, 6) * 70}ms`);
    });

    const revealer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          revealer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => revealer.observe(el));

    const countUp = (el) => {
      const target = Number(el.dataset.count || 0);
      if (!target) return;
      const duration = 1200;
      const start = performance.now();

      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.firstChild.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const counter = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countUp(entry.target);
          counter.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );

    document.querySelectorAll(".stat__num").forEach((el) => counter.observe(el));
  }

  /* ---------- enquiry form → WhatsApp ---------- */
  const form = document.getElementById("enquiry-form");
  const status = document.getElementById("form-status");

  if (form) {
    const field = (name) => form.elements[name];

    form.addEventListener("input", (event) => {
      if (event.target.classList.contains("field-error")) {
        event.target.classList.remove("field-error");
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const required = [field("name"), field("phone")];
      const missing = required.find((el) => !el.value.trim());

      required.forEach((el) => el.classList.toggle("field-error", !el.value.trim()));

      if (missing) {
        status.classList.add("is-error");
        status.textContent = "Please add your name and phone number.";
        missing.focus();
        return;
      }

      const lines = [
        "New enquiry from razuree.co.ke",
        "",
        `Name: ${field("name").value.trim()}`,
        `Phone: ${field("phone").value.trim()}`,
        field("email").value.trim() && `Email: ${field("email").value.trim()}`,
        `Service: ${field("service").value}`,
        field("location").value.trim() && `Location: ${field("location").value.trim()}`,
        field("message").value.trim() && `Details: ${field("message").value.trim()}`,
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener");
      status.classList.remove("is-error");
      status.textContent = "Opening WhatsApp with your enquiry…";
      form.reset();
    });
  }

  /* ---------- schematic: crop the sheet on narrow screens ---------- */
  const art = document.querySelector(".schematic__art");
  if (art) {
    const fitArt = () => {
      const narrow = window.matchMedia("(max-width: 720px)").matches;
      art.setAttribute("viewBox", narrow ? "40 84 540 424" : "0 0 620 690");
    };
    fitArt();
    window.addEventListener("resize", fitArt);
  }

  /* ---------- sticky header shadow ---------- */
  if (head) {
    const onScroll = () => head.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
