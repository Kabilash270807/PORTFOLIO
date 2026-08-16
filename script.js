(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------------------------------------------------
     Footer year
  --------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     Mobile nav toggle
  --------------------------------------------------------- */
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------------------------------------------------
     Scroll-spy: highlight active nav link
  --------------------------------------------------------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-link")
  );

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              var match = link.getAttribute("href") === "#" + id;
              link.classList.toggle("active", match);
              if (match) {
                link.setAttribute("aria-current", "true");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------
     Reveal-on-scroll
  --------------------------------------------------------- */
  var revealTargets = Array.prototype.slice.call(
    document.querySelectorAll(
      ".section-head, .id-card, .focus-card, .skill-group, .exp-col, .project-card, .contact-form, .contact-links"
    )
  );

  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("in-view");
    });
  }

  /* ---------------------------------------------------------
     Hero typewriter
  --------------------------------------------------------- */
  var typeEl = document.getElementById("typewriter");
  var typeStrings = [
    "BTech IT student.",
    "Focused on cybersecurity.",
    "Maintaining an 8.81 CGPA.",
    "Learning to break things, safely.",
  ];

  function runTypewriter() {
    if (!typeEl) return;

    if (prefersReducedMotion) {
      typeEl.textContent = typeStrings.join(" ");
      return;
    }

    var stringIndex = 0;
    var charIndex = 0;
    var deleting = false;
    var cursor = document.createElement("span");
    cursor.className = "cursor";
    cursor.setAttribute("aria-hidden", "true");

    function tick() {
      var current = typeStrings[stringIndex];
      var displayed = deleting
        ? current.substring(0, charIndex - 1)
        : current.substring(0, charIndex + 1);

      typeEl.textContent = displayed;
      typeEl.appendChild(cursor);

      charIndex = deleting ? charIndex - 1 : charIndex + 1;

      var delay = deleting ? 35 : 55;

      if (!deleting && charIndex === current.length) {
        delay = 1400;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        stringIndex = (stringIndex + 1) % typeStrings.length;
        delay = 300;
      }

      window.setTimeout(tick, delay);
    }

    tick();
  }

  runTypewriter();

  /* ---------------------------------------------------------
     Contact form -> mailto
  --------------------------------------------------------- */
  var form = document.getElementById("contact-form");
  var formNote = document.getElementById("form-note");
  var CONTACT_EMAIL = "kabilash9894@gmail.com";

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var message = document.getElementById("cf-message").value.trim();

      if (!name || !email || !message) {
        if (formNote) formNote.textContent = "Please fill in every field.";
        return;
      }

      var subject = encodeURIComponent("Portfolio contact from " + name);
      var body = encodeURIComponent(
        message + "\n\n— " + name + " (" + email + ")"
      );
      var mailtoUrl =
        "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;

      window.location.href = mailtoUrl;

      if (formNote) {
        formNote.textContent = "Opening your email app…";
      }
    });
  }
})();
