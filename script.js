/*zoom de foto */
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const close = document.getElementById("close");

document.querySelectorAll(".zoom-img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

close.addEventListener("click", () => {
  modal.style.display = "none";
});

/*carrucel de fotos*/
const slider = document.querySelector(".carrusel-slider");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function showSlide() {
  const width = slider.clientWidth;
  slider.style.transform = `translateX(${-index * width}px)`;
}

nextBtn.addEventListener("click", () => {
  index++;
  if (index >= slider.children.length) index = 0;
  showSlide();
});

prevBtn.addEventListener("click", () => {
  index--;
  if (index < 0) index = slider.children.length - 1;
  showSlide();
});


setInterval(() => {
  index++;
  if (index >= slider.children.length) index = 0;
  showSlide();
}, 4000);

