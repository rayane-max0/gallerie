function upDate(previewPic) {
  console.log("Survol:", previewPic.src);
  let imageDiv = document.getElementById("image");
  imageDiv.innerHTML = previewPic.alt;
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function unDo() {
  let imageDiv = document.getElementById("image");
  imageDiv.innerHTML = "Survolez ou sélectionnez une image ci-dessous pour l'afficher ici";
  imageDiv.style.backgroundImage = "url('')";
}

function addTabFocus() {
  let images = document.querySelectorAll('.gallery img');
  for (let img of images) {
    img.setAttribute('tabindex', '0');
  }
}
