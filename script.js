/* Default preview content, restored when the mouse leaves or focus is lost */
var DEFAULT_SRC = "images/mountains.jpg";
var DEFAULT_ALT = "Layered purple mountain ridges under an orange sunrise sky";
var DEFAULT_CAPTION = "Mountains at sunrise";

/* Called by onmouseover and onfocus: show the figure's photo in the preview */
function upDate(figure) {
  console.log("upDate triggered for: " + figure.querySelector("figcaption").textContent);
  var img = figure.querySelector("img");
  document.getElementById("previewImg").src = img.src;
  document.getElementById("previewImg").alt = img.alt;
  document.getElementById("previewCaption").textContent =
    figure.querySelector("figcaption").textContent;
}

/* Called by onmouseleave and onblur: restore the default preview */
function undo() {
  console.log("undo triggered");
  document.getElementById("previewImg").src = DEFAULT_SRC;
  document.getElementById("previewImg").alt = DEFAULT_ALT;
  document.getElementById("previewCaption").textContent = DEFAULT_CAPTION;
}

/* Called by onload: make every figure reachable with the keyboard */
function addTabFocus() {
  console.log("onload event triggered: addTabFocus is running");
  var figures = document.querySelectorAll("#gallery figure");
  for (var i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", "0");
    console.log("tabindex added to figure " + (i + 1));
  }
}
