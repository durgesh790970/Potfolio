// Typing animation
const typingEl = document.getElementById("typing");
const roles = [
  "AI & Machine Learning Student",
  "Python Developer",
  "Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1200);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  const speed = deleting ? 45 : 70;
  setTimeout(typeLoop, speed);
}
typeLoop();

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const mobileMenu = document.getElementById("mobileMenu");
const hamburger = document.getElementById("hamburger");
const closeMenu = document.getElementById("closeMenu");

hamburger.addEventListener("click", () => mobileMenu.classList.add("show"));
closeMenu.addEventListener("click", () => mobileMenu.classList.remove("show"));
mobileMenu.addEventListener("click", (e) => {
  if (e.target === mobileMenu) mobileMenu.classList.remove("show");
});
document.querySelectorAll(".mobile-link").forEach(link => {
  link.addEventListener("click", () => mobileMenu.classList.remove("show"));
});

// Reveal on scroll + animate progress bars
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Active nav link on scroll
const sections = ["about","resume","education","skills","projects","certifications","contact"]
  .map(id => document.getElementById(id));

const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {
  const y = window.scrollY + 120;
  let currentId = "about";

  for (const sec of sections) {
    if (sec && sec.offsetTop <= y) currentId = sec.id;
  }

  navLinks.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();