// Menu hamburger (telefono)
const nav = document.querySelector("nav");
const btn = nav.querySelector(".menu-btn");

function setMenu(open) {
  nav.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open);
}

btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", (e) => {
  if (!nav.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
