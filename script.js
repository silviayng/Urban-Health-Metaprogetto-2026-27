var L = [...document.querySelectorAll("nav a")];
function f() {
  var c = L[0];
  L.forEach((a) => {
    var e = document.querySelector(a.hash);
    if (e && e.getBoundingClientRect().top < innerHeight * 0.5) c = a;
  });
  L.forEach((a) => a.classList.toggle("on", a === c));
}
addEventListener("scroll", f, { passive: true });
f();
