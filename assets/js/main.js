(function () {
  "use strict";

  // Mobile nav: a real <button> toggles the panel and keeps aria-expanded in sync.
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.querySelector(".bi").className = open ? "bi bi-x-lg" : "bi bi-list";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Close the open menu on a tap or click outside the header.
  document.addEventListener("click", (e) => {
    if (nav && nav.classList.contains("is-open") && !e.target.closest(".site-header")) setOpen(false);
  });

  // Contact form: posts to forms/contact.php, which answers "OK" or a plain-sentence error.
  // Failures keep the visitor's text and offer email; the button is disabled while sending.
  const form = document.querySelector(".php-email-form");
  if (form) {
    const button = form.querySelector('button[type="submit"]');
    const loading = form.querySelector(".loading");
    const error = form.querySelector(".error-message");
    const sent = form.querySelector(".sent-message");
    const fallback = "Sorry, the message couldn't be sent. Please email aqibzahiruddin@gmail.com instead; your text is still in the form.";

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      loading.hidden = false;
      error.hidden = true;
      sent.hidden = true;

      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form) });
        const text = (await res.text()).trim();
        if (res.ok && text === "OK") {
          sent.hidden = false;
          form.reset();
        } else {
          // The handler's own messages are short sentences; anything else (HTML, server errors) gets the fallback.
          error.textContent = res.ok && text && text.length < 200 && !text.startsWith("<") ? text : fallback;
          error.hidden = false;
        }
      } catch {
        error.textContent = fallback;
        error.hidden = false;
      } finally {
        loading.hidden = true;
        button.disabled = false;
        button.removeAttribute("aria-busy");
      }
    });
  }

  // Scrollspy: mark the nav link whose section is under the header.
  const links = [...document.querySelectorAll('.site-nav ul a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.hash)).filter(Boolean);

  function spy() {
    const y = window.scrollY + 120;
    let current = null;
    sections.forEach((s) => { if (s.offsetTop <= y) current = s; });
    links.forEach((a) => a.classList.toggle("active", current !== null && a.hash === "#" + current.id));
  }

  if (sections.length) {
    spy();
    document.addEventListener("scroll", spy, { passive: true });
  }
})();
