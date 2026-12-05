function renderHeader() {
  const header = document.getElementById("site-header");

  if (!header) {
    return;
  }

  header.innerHTML = `
    <div class="scroll-progress" aria-hidden="true">
      <div class="scroll-progress__bar"></div>
    </div>
    <header class="site-header">
      <div class="top-info-bar">
        <div class="container d-flex align-items-center justify-content-between">
          <div class="top-info-details">
            <a href="tel:+919876543210">
              <i class="bi bi-telephone-fill" aria-hidden="true"></i>
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@skillnest.example">
              <i class="bi bi-envelope-fill" aria-hidden="true"></i>
              <span>info@skillnest.example</span>
            </a>
            <span class="top-info-hours">
              <i class="bi bi-clock-fill" aria-hidden="true"></i>
              <span>Mon-Sat, 8:00 AM - 8:00 PM</span>
            </span>
          </div>
          <div class="top-info-social" aria-label="Social media">
            <a href="https://www.facebook.com/" aria-label="Facebook">
              <i class="bi bi-facebook" aria-hidden="true"></i>
            </a>
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <i class="bi bi-instagram" aria-hidden="true"></i>
            </a>
            <a href="https://www.youtube.com/" aria-label="YouTube">
              <i class="bi bi-youtube" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>

      <nav class="navbar navbar-expand-lg site-navbar" aria-label="Main navigation">
        <div class="container">
          <a class="navbar-brand site-brand" href="index.html" aria-label="SkillNest home">
            <span class="site-brand__icon">
              <i class="bi bi-mortarboard-fill" aria-hidden="true"></i>
            </span>
            <span>SkillNest</span>
          </a>

          <div class="site-navbar__actions">
            <button
              class="theme-toggle"
              type="button"
              aria-label="Switch to dark theme"
              title="Switch theme"
            >
              <i class="bi bi-moon-stars-fill" aria-hidden="true"></i>
            </button>
            <button
              class="navbar-toggler site-navbar__toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#skillNestNav"
              aria-controls="skillNestNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="hamburger-icon" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>

          <div class="collapse navbar-collapse site-nav-collapse" id="skillNestNav">
            <ul class="navbar-nav ms-auto align-items-lg-center">
              <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
              <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
              <li class="nav-item"><a class="nav-link" href="courses.html">Courses</a></li>
              <li class="nav-item"><a class="nav-link" href="gallery.html">Gallery</a></li>
              <li class="nav-item"><a class="nav-link" href="faq.html">FAQ</a></li>
              <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
              <li class="nav-item mobile-enroll-item">
                <a class="btn-brand mobile-enroll" href="contact.html">Enroll Now</a>
              </li>
            </ul>
          </div>

          <a class="btn-brand header-enroll-top" href="contact.html">Enroll Now</a>
        </div>
      </nav>
    </header>
  `;

  const siteHeader = header.querySelector(".site-header");
  const progressBar = header.querySelector(".scroll-progress__bar");
  const navCollapse = header.querySelector(".site-nav-collapse");
  const themeToggle = header.querySelector(".theme-toggle");
  let scrollUpdateScheduled = false;

  function updateScrollState() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress =
      scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

    siteHeader.classList.toggle("scrolled", window.scrollY > 50);
    progressBar.style.width = `${Math.min(scrollProgress, 100)}%`;
    scrollUpdateScheduled = false;
  }

  function scheduleScrollUpdate() {
    if (!scrollUpdateScheduled) {
      scrollUpdateScheduled = true;
      window.requestAnimationFrame(updateScrollState);
    }
  }

  function updateThemeButton() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const icon = themeToggle.querySelector("i");

    icon.className = isDark
      ? "bi bi-sun-fill"
      : "bi bi-moon-stars-fill";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  const currentFile =
    window.location.pathname.split("/").pop() || "index.html";

  header.querySelectorAll(".site-nav-collapse .nav-link").forEach((link) => {
    const linkFile = link.getAttribute("href").split("/").pop() || "index.html";

    if (linkFile === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }

    link.addEventListener("click", () => {
      if (window.bootstrap && navCollapse.classList.contains("show")) {
        window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") !== "dark";
    const theme = isDark ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-bs-theme", theme);
    updateThemeButton();

    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      console.warn("Theme preference could not be saved in this browser.", error);
    }
  });

  updateThemeButton();
  updateScrollState();
  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate);
}

function renderFooter() {
  const footer = document.getElementById("site-footer");

  if (!footer) {
    return;
  }

  footer.innerHTML = `
    <footer class="site-footer">
      <div class="site-footer__glow" aria-hidden="true"></div>
      <svg class="site-footer__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,72 C180,18 360,18 540,62 C760,116 940,106 1120,54 C1260,14 1360,22 1440,48 L1440,120 L0,120 Z"></path>
      </svg>
      <div class="container site-footer__content">
        <div class="site-footer__newsletter">
          <div class="site-footer__newsletter-inner">
            <div class="site-footer__newsletter-copy">
              <span class="site-footer__eyebrow">Stay in the loop</span>
              <h2>Get learning updates in your inbox</h2>
              <p>News, course updates, and practical tips from SkillNest.</p>
            </div>
            <form class="site-footer__newsletter-form" novalidate>
              <label class="visually-hidden" for="footer-newsletter-email">Email address</label>
              <input
                id="footer-newsletter-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="Your email address"
                required
              >
              <button class="btn-brand" type="submit">Subscribe</button>
              <div class="site-footer__newsletter-message alert d-none" role="status" aria-live="polite"></div>
              <small>This demo form does not send or store your email.</small>
            </form>
          </div>
        </div>

        <div class="row g-4 g-lg-5 site-footer__columns">
          <div class="col-12 col-sm-6 col-lg-3">
            <a class="site-footer__brand" href="index.html" aria-label="SkillNest home">
              <span class="site-footer__brand-icon"><i class="bi bi-mortarboard-fill" aria-hidden="true"></i></span>
              <span>SkillNest</span>
            </a>
            <p class="site-footer__about">
              Practical computer education to help you build confidence, unlock
              opportunities, and lead your future.
            </p>
            <div class="site-footer__socials" aria-label="Follow SkillNest">
              <a href="https://www.facebook.com/" aria-label="Facebook"><i class="bi bi-facebook" aria-hidden="true"></i></a>
              <a href="https://www.instagram.com/" aria-label="Instagram"><i class="bi bi-instagram" aria-hidden="true"></i></a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><i class="bi bi-youtube" aria-hidden="true"></i></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
              <a href="https://wa.me/919876543210" aria-label="WhatsApp"><i class="bi bi-whatsapp" aria-hidden="true"></i></a>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-lg-3">
            <h2 class="site-footer__heading">Quick Links</h2>
            <ul class="site-footer__links">
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About</a></li>
              <li><a href="courses.html">Courses</a></li>
              <li><a href="gallery.html">Gallery</a></li>
              <li><a href="faq.html">FAQ</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>

          <div class="col-12 col-sm-6 col-lg-3">
            <h2 class="site-footer__heading">Legal</h2>
            <ul class="site-footer__links">
              <li><a href="privacy-policy.html">Privacy Policy</a></li>
              <li><a href="terms.html">Terms &amp; Conditions</a></li>
              <li><a href="refund-policy.html">Refund Policy</a></li>
            </ul>
          </div>

          <div class="col-12 col-sm-6 col-lg-3">
            <h2 class="site-footer__heading">Contact</h2>
            <ul class="site-footer__contact">
              <li>
                <i class="bi bi-geo-alt-fill" aria-hidden="true"></i>
                <span>Bhavnagar, Gujarat, India</span>
              </li>
              <li>
                <i class="bi bi-telephone-fill" aria-hidden="true"></i>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <i class="bi bi-envelope-fill" aria-hidden="true"></i>
                <a href="mailto:info@skillnest.example">info@skillnest.example</a>
              </li>
              <li>
                <i class="bi bi-clock-fill" aria-hidden="true"></i>
                <span>Mon-Sat, 8:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="site-footer__bottom">
          <p>&copy; <span data-footer-year></span> SkillNest Computer Academy. All rights reserved.</p>
          <p>Made by Your Name - TICL Academy Student</p>
        </div>
      </div>
    </footer>
  `;

  const year = footer.querySelector("[data-footer-year]");
  const newsletterForm = footer.querySelector(".site-footer__newsletter-form");
  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const message = newsletterForm.querySelector(".site-footer__newsletter-message");

  year.textContent = new Date().getFullYear();

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    message.classList.remove("d-none", "alert-success", "alert-danger");

    if (!emailInput.value.trim() || !emailInput.validity.valid) {
      message.classList.add("alert-danger");
      message.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }

    message.classList.add("alert-success");
    message.textContent = "Thank you for subscribing!";
    newsletterForm.reset();
  });
}

function renderFloatingActions() {
  const actions = document.createElement("div");
  actions.className = "floating-actions";
  actions.innerHTML = `
    <a
      class="whatsapp-float"
      href="https://wa.me/919876543210?text=Hello%20SkillNest%2C%20I%27d%20like%20to%20know%20more%20about%20your%20courses."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SkillNest on WhatsApp"
    >
      <i class="bi bi-whatsapp" aria-hidden="true"></i>
    </a>
    <button class="back-to-top" type="button" aria-label="Back to top" aria-hidden="true" tabindex="-1">
      <span class="back-to-top__inner"><i class="bi bi-arrow-up" aria-hidden="true"></i></span>
    </button>
  `;
  document.body.appendChild(actions);

  const backToTop = actions.querySelector(".back-to-top");
  let updateScheduled = false;

  function updateFloatingActions() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress =
      scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    const isVisible = window.scrollY > 300;

    backToTop.style.setProperty(
      "--scroll-progress",
      `${Math.min(scrollProgress, 100)}%`
    );
    backToTop.classList.toggle("is-visible", isVisible);
    backToTop.setAttribute("aria-hidden", String(!isVisible));
    backToTop.tabIndex = isVisible ? 0 : -1;
    updateScheduled = false;
  }

  function scheduleFloatingActionUpdate() {
    if (!updateScheduled) {
      updateScheduled = true;
      window.requestAnimationFrame(updateFloatingActions);
    }
  }

  backToTop.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    window.scrollTo({ top: 0, behavior });
  });

  updateFloatingActions();
  window.addEventListener("scroll", scheduleFloatingActionUpdate, { passive: true });
  window.addEventListener("resize", scheduleFloatingActionUpdate);
}

function bindButtonRipples() {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const button = event.target.closest(
      ".btn, .btn-brand, .btn-outline-brand, .hero__demo-button, " +
      ".popular-course__button, .home-cta__enroll, .home-cta__call"
    );

    if (!button) {
      return;
    }

    const bounds = button.getBoundingClientRect();
    const diameter = Math.max(bounds.width, bounds.height);
    const clickX = event.detail === 0
      ? bounds.width / 2
      : event.clientX - bounds.left;
    const clickY = event.detail === 0
      ? bounds.height / 2
      : event.clientY - bounds.top;
    const ripple = document.createElement("span");

    ripple.className = "button-ripple";
    ripple.style.width = `${diameter}px`;
    ripple.style.height = `${diameter}px`;
    ripple.style.left = `${clickX - diameter / 2}px`;
    ripple.style.top = `${clickY - diameter / 2}px`;
    button.classList.add("ripple-target");
    button.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  renderFloatingActions();
  bindButtonRipples();
});
