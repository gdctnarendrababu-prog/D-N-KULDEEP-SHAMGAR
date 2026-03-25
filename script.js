/* Client-side interactions for the profile website */

(function () {
  function byId(id) {
    return document.getElementById(id);
  }

  function setStatus(el, message, kind) {
    if (!el) return;
    el.textContent = message;
    el.classList.remove("is-error");
    el.classList.remove("is-success");
    if (kind === "error") el.classList.add("is-error");
    if (kind === "success") el.classList.add("is-success");
  }

  function isEmailValid(email) {
    // Simple, practical email validation.
    // (Not RFC-perfect, but good for UI validation.)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function initNav() {
    var toggleBtn = document.querySelector(".nav-toggle");
    var menu = byId("nav-menu");
    if (!toggleBtn || !menu) return;

    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("is-open");
    });

    var navLinks = document.querySelectorAll(".nav-link");
    if (!navLinks || navLinks.length === 0) return;

    function setActive(hash) {
      for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("is-active");
      }
      for (var j = 0; j < navLinks.length; j++) {
        var href = navLinks[j].getAttribute("href") || "";
        if (href === hash) navLinks[j].classList.add("is-active");
      }
    }

    for (var k = 0; k < navLinks.length; k++) {
      navLinks[k].addEventListener("click", function (e) {
        var target = this.getAttribute("href");
        if (!target || target.charAt(0) !== "#") return;

        e.preventDefault();
        setActive(target);

        var el = byId(target.substring(1));
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        // Close mobile menu after navigation.
        if (menu.classList.contains("is-open")) {
          menu.classList.remove("is-open");
          toggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Mark active section while scrolling.
    var sections = [];
    var anchors = ["about", "teaching", "experience", "highlights", "contact"];
    for (var s = 0; s < anchors.length; s++) {
      var sec = byId(anchors[s]);
      if (sec) sections.push(sec);
    }

    if (sections.length === 0) return;

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          var visible = entries
            .filter(function (x) { return x.isIntersecting; })
            .sort(function (a, b) { return (b.intersectionRatio || 0) - (a.intersectionRatio || 0); })[0];
          if (!visible) return;
          var id = visible.target.getAttribute("id");
          if (id) setActive("#" + id);
        },
        { root: null, rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.15, 0.35, 0.6] }
      );
      for (var o = 0; o < sections.length; o++) observer.observe(sections[o]);
    } else {
      // Fallback: keep active based on current URL hash.
      if (window.location.hash) setActive(window.location.hash);
    }

    // Initial active state.
    if (window.location.hash) setActive(window.location.hash);
  }

  function initFooter() {
    var yearEl = byId("year");
    if (!yearEl) return;
    yearEl.textContent = String(new Date().getFullYear());
  }

  function initContactForm() {
    var form = byId("contact-form");
    if (!form) return;

    var statusEl = byId("form-status");
    var nameEl = byId("name");
    var emailEl = byId("email");
    var subjectEl = byId("subject");
    var msgEl = byId("message");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = (nameEl && nameEl.value ? nameEl.value.trim() : "");
      var email = (emailEl && emailEl.value ? emailEl.value.trim() : "");
      var subject = (subjectEl && subjectEl.value ? subjectEl.value.trim() : "");
      var message = (msgEl && msgEl.value ? msgEl.value.trim() : "");

      if (!name) {
        setStatus(statusEl, "Please enter your full name.", "error");
        nameEl && nameEl.focus();
        return;
      }
      if (!email || !isEmailValid(email)) {
        setStatus(statusEl, "Please enter a valid email address.", "error");
        emailEl && emailEl.focus();
        return;
      }
      if (!subject) {
        setStatus(statusEl, "Please enter a subject.", "error");
        subjectEl && subjectEl.focus();
        return;
      }
      if (!message || message.length < 10) {
        setStatus(statusEl, "Message should be at least 10 characters.", "error");
        msgEl && msgEl.focus();
        return;
      }

      // Demo success message.
      setStatus(statusEl, "Thanks! Your message looks good. (Demo form: not sent.)", "success");
      form.reset();
    });
  }

  function initPlaceholderLinks() {
    // These are placeholders: switch '#' to real links in the HTML when you have them.
    // The JS just enables the email/cv/linkedin text styling if you later update hrefs.
    var emailLink = byId("profile-email-link");
    var cvLink = byId("profile-cv-link");
    var linkedInLink = byId("profile-linkedin");
    var links = [emailLink, cvLink, linkedInLink];

    for (var i = 0; i < links.length; i++) {
      if (!links[i]) continue;
      links[i].setAttribute("aria-label", links[i].textContent);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initFooter();
    initContactForm();
    initPlaceholderLinks();
  });
})();

