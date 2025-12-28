/* =============================
   Typed.js Role Animation
============================= */
document.addEventListener("DOMContentLoaded", () => {
  new Typed(".role", {
    strings: [
      "Full Stack Developer",
      "Web Developer",
      "UI-UX Designer",
      "Backend Developer",
      "Coder",
    ],
    loop: true,
    typeSpeed: 100,
    backSpeed: 80,
    backDelay: 1000,
  });

  /* =============================
     Contact Form Reset
  ============================= */
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", () => {
      setTimeout(() => {
        form.reset();
      }, 1000);
    });
  }

  /* =============================
     Mobile Menu Toggle
  ============================= */
  const hamburger = document.getElementById("hamburger");
  const navItems = document.getElementById("nav-items");

  if (hamburger && navItems) {
    hamburger.addEventListener("click", () => {
      navItems.classList.toggle("active");
    });

    // Close menu on link click
    const links = document.querySelectorAll(".nav-items a");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        navItems.classList.remove("active");
      });
    });
  }
});
