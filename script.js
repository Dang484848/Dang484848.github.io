const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const reveals = document.querySelectorAll(".reveal");
if (!reduceMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        const sibs = [...el.parentElement.children].filter((n) => n.classList.contains("reveal"));
        el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 3) * 80}ms`;
        el.dataset.visible = "";
        obs.unobserve(el);
      }
    },
    { rootMargin: "-8% 0px -8% 0px", threshold: 0.12 }
  );
  for (const el of reveals) io.observe(el);
} else {
  for (const el of reveals) el.dataset.visible = "";
}

const nav = document.getElementById("nav");
if (nav) {
  const setNav = () => nav.toggleAttribute("data-scrolled", window.scrollY > 8);
  setNav();
  window.addEventListener("scroll", setNav, { passive: true });
}

const stage = document.getElementById("hero-object");
if (stage && !reduceMotion && finePointer) {
  let ticking = false;
  const update = () => {
    const rect = stage.getBoundingClientRect();
    const mid = window.innerHeight / 2;
    const delta = (rect.top + rect.height / 2 - mid) / mid;
    stage.style.setProperty("--py", `${(-delta * 18).toFixed(2)}px`);
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}