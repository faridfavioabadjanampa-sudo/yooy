
// MENSAJE DE BIENVENIDA
alert("Bienvenido a ShopNow Express");

// BOTÓN DE PROMOCIONES
const botones = document.querySelectorAll("button");

botones.forEach(function(boton) {
    boton.addEventListener("click", function() {
        alert("Gracias por visitar ShopNow Express");
    });
});

// FORMULARIO DE REGISTRO
const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();
    alert("Registro enviado correctamente");
});
