const navWrap = document.getElementById("siteNav");
const menu = document.getElementById("menu");
const hamburger = document.getElementById("hamburgerBtn");
const links = Array.from(menu.querySelectorAll("a"));

// Toggle mobile menu
hamburger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", open);
});

// Close menu on link click
links.forEach(a => {
  a.addEventListener("click", () => {
    if (menu.classList.contains("open")) {
      menu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
});

// Scroll effect
function onScroll() {
  if (window.scrollY > 36) navWrap.classList.add("scrolled");
  else navWrap.classList.remove("scrolled");
}
window.addEventListener("scroll", onScroll);
onScroll();

// Highlight active section
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = links.find(l => l.dataset.target === entry.target.id);
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove("active"));
        if (link) link.classList.add("active");
      }
    });
  },
  { root: null, rootMargin: "-40% 0px -40% 0px" }
);

links.forEach(l => {
  const section = document.getElementById(l.dataset.target);
  if (section) observer.observe(section);
});

// Smooth scroll
document.documentElement.style.scrollBehavior = "smooth";