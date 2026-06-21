/* =========================================================
   DRISHTI VERMA — PORTFOLIO SCRIPT
   Handles: mobile nav, active link highlight, scroll reveal,
   animated ledger bars, back-to-top, resume placeholder toast
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. MOBILE NAV TOGGLE ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  /* Close mobile menu when a link is clicked */
  var allNavLinks = document.querySelectorAll(".nav-link");
  allNavLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 2. NAVBAR SHADOW ON SCROLL ---------- */
  var navbar = document.getElementById("navbar");

  function handleNavbarShadow() {
    if (window.scrollY > 12) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleNavbarShadow);
  handleNavbarShadow();

  /* ---------- 3. SCROLL CUE BUTTON ---------- */
  var scrollCue = document.getElementById("scrollCue");
  if (scrollCue) {
    scrollCue.addEventListener("click", function () {
      var about = document.getElementById("about");
      if (about) about.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- 4. SCROLL-REVEAL ANIMATIONS ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---------- 5. ANIMATED LEDGER BARS (Education section) ---------- */
  var ledgerBars = document.querySelectorAll(".ledger-bar");

  var barObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var fill = entry.target.querySelector(".ledger-bar-fill");
          var target = entry.target.getAttribute("data-target") || 0;
          // Small delay so the bar animates after the row fades in
          setTimeout(function () {
            fill.style.width = target + "%";
          }, 200);
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  ledgerBars.forEach(function (bar) {
    barObserver.observe(bar);
  });

  /* ---------- 6. ACTIVE NAV LINK ON SCROLL ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinkMap = {};

  allNavLinks.forEach(function (link) {
    var id = link.getAttribute("href").replace("#", "");
    navLinkMap[id] = link;
  });

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.id;
        var link = navLinkMap[id];
        if (!link) return;

        if (entry.isIntersecting) {
          allNavLinks.forEach(function (l) { l.classList.remove("active-link"); });
          link.classList.add("active-link");
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /* ---------- 7. BACK TO TOP BUTTON ---------- */
  var backToTop = document.getElementById("backToTop");

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 8. DOWNLOAD RESUME PLACEHOLDER ---------- */
  // The resume button currently points to "#" as a placeholder.
  // Replace the href on .btn-download elements in index.html with
  // the real path to your resume PDF (e.g. "assets/Drishti-Verma-Resume.pdf").
  var downloadButtons = document.querySelectorAll(".btn-download");
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  downloadButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var href = btn.getAttribute("href");
      if (!href || href === "#") {
        e.preventDefault();
        showToast("Add a link to your resume PDF in index.html to enable this button.");
      }
    });
  });

});
