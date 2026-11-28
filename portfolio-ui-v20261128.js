/* =========================================================
   Page chrome (v20261128): header state, active nav,
   mobile menu, back to top and the contact form.
   ========================================================= */
(() => {
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("backtotop");

  /* Header and back-to-top state: one rAF-throttled passive listener. */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 16);
      backToTop.classList.toggle("show", y > 600);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main").focus({ preventScroll: true });
  });

  /* Active nav link via IntersectionObserver (no layout reads on scroll). */
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => {
        const on = a.getAttribute("href") === "#" + entry.target.id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => io.observe(s));

  /* Mobile menu (native dialog: focus trap, Escape and inert page for free). */
  const menu = document.getElementById("mobile-menu");
  const hamburger = document.getElementById("hamburger");
  hamburger.addEventListener("click", () => { menu.showModal(); hamburger.setAttribute("aria-expanded", "true"); });
  menu.addEventListener("close", () => hamburger.setAttribute("aria-expanded", "false"));
  document.getElementById("mobile-close").addEventListener("click", () => menu.close());
  menu.addEventListener("click", e => {
    if (e.target === menu || e.target.closest("a")) menu.close();
  });

  /* Contact form: opens the visitor's email app with the message prefilled. */
  document.getElementById("contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const msg = document.getElementById("cf-msg").value.trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n${name} (${email})`);
    window.location.href = `mailto:haikals2002@gmail.com?subject=${subject}&body=${body}`;
  });
})();
