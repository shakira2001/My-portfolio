// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Slide navigation
const pages = document.querySelectorAll(".page");
const links = document.querySelectorAll("nav a, .btn");

let currentPage = document.querySelector(".page.active");

links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetPage = document.getElementById(targetId);

    if (targetPage !== currentPage) {
      const exitDirection = targetPage.offsetTop > currentPage.offsetTop ? "exit-left" : "exit-right";
      currentPage.classList.remove("active");
      currentPage.classList.add(exitDirection);

      setTimeout(() => currentPage.classList.remove(exitDirection), 800);

      // Animate target page
      targetPage.classList.add("active");
      const animatedEls = targetPage.querySelectorAll(".fade-slide");
      animatedEls.forEach((el, i) => {
        el.style.animationDelay = `${i * 0.3}s`;
        el.classList.remove("fade-slide"); // reset
        void el.offsetWidth; // trigger reflow
        el.classList.add("fade-slide"); // reapply
      });

      currentPage = targetPage;
    }
  });
});
