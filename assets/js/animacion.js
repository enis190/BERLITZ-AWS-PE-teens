// Muestra los elementos .reveal al entrar en pantalla (agrega .is_visible).
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".reveal");
  const mostrar = (el) => el.classList.add("is_visible");

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          mostrar(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -20% 0px" }
  );

  items.forEach((el) => {
    if (el.classList.contains("reveal_on_load")) {
      // Espera a que el loader (fadeOut de 600ms) deje ver el banner
      setTimeout(() => mostrar(el), 350);
    } else {
      io.observe(el);
    }
  });

  // El pie nunca sube hasta la zona de disparo: se muestra al llegar al final
  const alFinal = () => {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      items.forEach(mostrar);
      window.removeEventListener("scroll", alFinal);
    }
  };
  window.addEventListener("scroll", alFinal, { passive: true });
  alFinal();
});
