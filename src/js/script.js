// *** LIGHTBOX ***

const lightbox = document.querySelector("#lightbox");

const lightboxImg = document.querySelector("#lightbox img");

lightboxImg?.addEventListener("click", () => lightbox.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightboxImg.src = evt.target.dataset.fullImg;
  lightbox.showModal();
});

function construireAccordeon(src, largeur, hauteur) {
  const accordeon = document.createElement("div");
  accordeon.className = "accordeon";
  accordeon.style.setProperty("--w", `${largeur / NB_PANNEAUX}px`);
  accordeon.style.setProperty("--h", `${hauteur}px`);

  let parent = accordeon;
  for (let i = 0; i < NB_PANNEAUX; i++) {
    const panneau = document.createElement("div");
    panneau.className = "panneau";
    panneau.style.setProperty("--sens", i % 2 ? 1 : -1); 
    panneau.style.backgroundImage = `url("${src}")`;
    panneau.style.backgroundSize = `${NB_PANNEAUX * 100}% 100%`;
    panneau.style.backgroundPosition = `${(i / (NB_PANNEAUX - 1)) * 100}% 0`;
    parent.append(panneau);
    parent = panneau;
  }


  parent.addEventListener("animationend", () => {
    accordeon.remove();
    lightboxImg.style.visibility = "";
  });

  return accordeon;
}

lightboxImg?.addEventListener("click", () => lightbox.close());

document.body.addEventListener("click", async (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;

  lightboxImg.src = evt.target.dataset.fullImg;
  await lightboxImg.decode(); 
  lightbox.showModal();
  const { width, height } = lightboxImg.getBoundingClientRect();

  lightboxImg.style.visibility = "hidden";
  lightbox.append(construireAccordeon(lightboxImg.src, width, height));
});