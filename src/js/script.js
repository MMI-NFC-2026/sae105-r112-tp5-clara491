// *** LIGHTBOX ***

const lightbox = document.querySelector("#lightbox");

const lightboxImg = document.querySelector("#lightbox img");

lightboxImg?.addEventListener("click", () => lightbox.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightboxImg.src = evt.target.dataset.fullImg;
  lightbox.showModal();
});

