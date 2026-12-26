// Native scroll snapping handles touch swipes. Buttons loop at either end.
const slides = document.querySelector(".slides");
const controls = document.querySelectorAll(".carousel button");

function moveByOne(step) {
  const count = slides.children.length;
  const current = Math.round(slides.scrollLeft / slides.clientWidth);
  const next = (current + step + count) % count;
  slides.scrollTo({ left: next * slides.clientWidth });
}

controls[0].addEventListener("click", () => moveByOne(-1));
controls[1].addEventListener("click", () => moveByOne(1));
