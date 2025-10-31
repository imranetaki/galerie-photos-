function upDate(previewPic) {
  console.log("L'événement se déclenche ✅");
  console.log("Aperçu de l'image :", previewPic);
  console.log("Texte alternatif :", previewPic.alt);
  console.log("Chemin source :", previewPic.src);

  // Sélectionne la div principale
  let imageDiv = document.getElementById("image");

  // Change le texte pour la description de l’image
  imageDiv.innerHTML = previewPic.alt;

  // Met à jour l’image d’arrière-plan
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}
function unDo() {
  console.log("Retour à l'état initial 🌀");

  let imageDiv = document.getElementById("image");

  // Réinitialiser le fond
  imageDiv.style.backgroundImage = "url('')";

  // Remettre le texte original
  imageDiv.innerHTML = "Hover over an image below to display here";
}
