document.addEventListener('DOMContentLoaded', function () {

  // Dynamic year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('mobile-menu-icon-open');
  const closeIcon = document.getElementById('mobile-menu-icon-close');

  toggle.addEventListener('click', () => {
    const open = menu.style.maxHeight && menu.style.maxHeight !== "0px";

    if (open) {
      menu.style.maxHeight = "0px";
      openIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    } else {
      menu.style.maxHeight = menu.scrollHeight + "px";
      openIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
    }
  });

  // Scroll reveal animations
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => observer.observe(el));

});
