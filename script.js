let siguiendo = false;

function cambiaColor() {
    const btn = document.getElementById("btn");

    if (!siguiendo) {
        btn.textContent = "Siguiendo";
        btn.style.backgroundColor = "green";
        descripcion.textContent = "Siguiendo al lado oscuro 😈";
        siguiendo = true;

    } else {
        btn.textContent = "Seguir";
        btn.style.backgroundColor = "#ff4757";
        siguiendo = false;
    }
}