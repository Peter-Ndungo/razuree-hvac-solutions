(() => {
  "use strict";

  const WHATSAPP_NUMBER = "254712000000";

  /* ── Mobile navigation ─────────────────────────────────────── */

  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");

  const setNav = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("is-locked", open);
  };

  if (nav && burger) {
    burger.addEventListener("click", () => {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        burger.focus();
      }
    });

    window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
      if (event.matches) setNav(false);
    });
  }

  /* ── Header state on scroll ────────────────────────────────── */

  const header = document.getElementById("site-header");

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ── Current section in navigation ─────────────────────────── */

  const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']"))
    .filter((link) => !link.classList.contains("nav__cta"));

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const visible = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let best = null;
        visible.forEach((ratio, id) => {
          if (ratio > 0 && (!best || ratio > best.ratio)) best = { id, ratio };
        });

        navLinks.forEach((link) => {
          link.classList.toggle(
            "is-active",
            Boolean(best) && link.getAttribute("href") === `#${best.id}`
          );
        });
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.75] }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ── Quotation form → WhatsApp ─────────────────────────────── */

  const form = document.getElementById("quote-form");
  const status = document.getElementById("form-status");

  if (form && status) {
    const field = (name) => form.elements.namedItem(name);

    const reject = (message, name) => {
      status.classList.add("is-error");
      status.textContent = message;
      const input = field(name);
      if (input) input.focus();
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const value = (name) => {
        const input = field(name);
        return input ? input.value.trim().replace(/\s+/g, " ") : "";
      };

      const name = value("name");
      const phone = value("phone");
      const email = value("email");
      const service = value("service");
      const location = value("location");
      const details = value("details");

      if (!name) return reject("Please add your name.", "name");
      if (!phone) return reject("Please add a phone number so we can reply.", "phone");
      if (!/^\+?[\d\s()-]{7,}$/.test(phone)) {
        return reject("That phone number doesn’t look right — digits only, please.", "phone");
      }

      const lines = [
        "Hello RAZUREE, I would like a quotation.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Service: ${service}`,
        location ? `Location: ${location}` : null,
        details ? "" : null,
        details ? `Details: ${details}` : null,
      ].filter((line) => line !== null);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

      status.classList.remove("is-error");
      status.textContent = "Opening WhatsApp with your enquiry…";

      const chat = window.open(url, "_blank");
      if (chat) chat.opener = null;
      else {
        status.textContent = "Your browser blocked the new tab — ";
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "open WhatsApp here";
        status.append(link, " to finish sending.");
      }
    });
  }

  /* ── Footer year ───────────────────────────────────────────── */

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
