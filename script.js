const items = [...document.querySelectorAll(".nav-item")];
const orb = document.querySelector("#activeOrb");
const navBar = document.querySelector("#navBar");

function activate(item, shouldFocus = false) {
  const index = items.indexOf(item);
  items.forEach((link, i) => {
    const active = i === index;
    link.classList.toggle("active", active);
    link.setAttribute("aria-pressed", String(active));
  });

  const first = items[0].getBoundingClientRect();
  const current = item.getBoundingClientRect();
  const offset = current.left - first.left;
  orb.style.transform = `translateX(${offset}px)`;

  if (shouldFocus) item.focus();
}

items.forEach(item => {
  item.addEventListener("click", () => activate(item));
  item.addEventListener("keydown", event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const current = items.indexOf(item);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = items[(current + direction + items.length) % items.length];
    activate(next, true);
  });
});

window.addEventListener("resize", () => {
  const active = items.find(item => item.classList.contains("active"));
  if (active) activate(active);
});

activate(items[0]);
