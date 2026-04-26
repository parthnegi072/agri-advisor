// ============================================================
//  KrishiMitra – Main App Initializer
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  // Render tips on load
  renderTips("all");

  // Hamburger menu toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "64px";
      navLinks.style.left = "0";
      navLinks.style.right = "0";
      navLinks.style.background = "var(--green-dark)";
      navLinks.style.padding = "1rem 2rem";
      navLinks.style.gap = "1.2rem";
    });
  }

  // Highlight active nav link on scroll
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) {
        current = sec.getAttribute("id");
      }
    });
    navItems.forEach(a => {
      a.style.color = a.getAttribute("href") === `#${current}` ? "var(--amber)" : "";
    });
  });
});
