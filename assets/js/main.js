(() => {
  const menu = document.querySelector(".menu");
  if (!menu) return;

  const toggle = menu.querySelector("summary");
  const close = (returnFocus = false) => {
    if (!menu.open) return;
    menu.open = false;
    if (returnFocus) toggle.focus();
  };

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => close());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close(true);
  });

  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) close();
  });

  window.matchMedia("(min-width: 1041px)").addEventListener("change", (event) => {
    if (event.matches) close();
  });
})();
