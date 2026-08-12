console.log("JavaScript cargado correctamente");

function showProperties(element) {
    console.log(element.alt);
    console.log(element.src);

    document.getElementById("message").innerHTML = element.alt;
    document.getElementById("message").style.backgroundImage = "url('" + element.src + "')";
}

function undo() {
    document.getElementById("message").style.backgroundImage = "url('')";
    document.getElementById("message").innerHTML = "Pase el ratón por encima de una imagen para mostrarla aquí";
}

function addTabFocus() {
    console.log("La función addTabFocus se ejecutó");

    var images = document.querySelectorAll(".galeria img");

    for (var i = 0; i < images.length; i++) {
        console.log(images[i]);
        images[i].setAttribute("tabindex", "0");
    }
}