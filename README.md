- nom : Laprade
- prénom : Clara
- URL Netlify : 

# Travail

N'oublier pas votre nom, prénom et l'URL de publication Netlify...

# Ouvrir manuellement le dialogue

Testez dans la console :

```js
lightBox = document.querySelector("#lightbox");

lightBox.showModal();

lightBox.close();
```

# Code CSS

Faire le code CSS pour la mise ne forme du dialogue (étant ouvert !).

Vous devez obtenir comme la vidéo sur Moodle.

[::backdrop](https://developer.mozilla.org/fr/docs/Web/CSS/::backdrop) pour la mise en forme du fond.

**Faire de nombreux commits pour chaque étape**

```css
/**
* Lightbox
*/

img[data-full-img] {
  cursor: pointer;
}

#lightbox {
}
#lightbox[open] {
  animation: ________ 600ms;
}
@keyframes ________ {
  from {
    transform: scale(0.1);
  }
}

dialog#lightbox::backdrop {
  animation: _______ 3s;
}
@keyframes ________ {
  from {
    opacity: 0;
  }
}

#lightbox img {
}
```

# Code JS

Pour montrer le dialogue, utiliser la méthode [showModal](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal) et fait qu'un click sur lui le ferme ([close](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/close)).

Faire qu'un clic sur une miniature ouvre l'image correspondante (attribut `data-full-img`). Lire le "data attribute" par la propriété [dataset](https://developer.mozilla.org/fr/docs/Web/API/HTMLElement/dataset)

**Faire de nombreux commits pour chaque étape**

```js
// *** LIGHTBOX ***

const __________ = document.querySelector("#lightbox");

const __________ = document.querySelector("#lightbox img");

__________?.addEventListener("click", () => ________.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  ___________.src = evt.target.dataset.fullImg;
  ___________.showModal();
});
```
