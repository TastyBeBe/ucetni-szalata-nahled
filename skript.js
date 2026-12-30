// Jediný skript na stránce: dotáhne čáry pod součtem a usadí papíry s referencemi, až na ně přijde řada.
// Bez skriptu, bez pohybu i na snímku celé stránky je všechno rovnou na místě.
(() => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  addEventListener("scroll", () => {
    const hlidac = new IntersectionObserver((zaznamy) => {
      for (const z of zaznamy) if (z.isIntersecting) { z.target.classList.remove("ceka"); hlidac.unobserve(z.target); }
    }, { rootMargin: "0px 0px -14% 0px" });
    for (const prvek of document.querySelectorAll("[data-pohyb]")) {
      if (prvek.getBoundingClientRect().top > innerHeight) { prvek.classList.add("ceka"); hlidac.observe(prvek); }
    }
  }, { once: true, passive: true });
})();
