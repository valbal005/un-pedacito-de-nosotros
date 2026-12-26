const boton = document.getElementById("botonSorpresa");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {

  mensaje.innerHTML =
    "💕 ¡Eres una de mis casualidades favoritas! " +
    "Y esto apenas comienza... Te quiero muchísimo. ♡";

  boton.innerHTML = "¡Te quiero! 💗";

  for (let i = 0; i < 15; i++) {
    const corazon = document.createElement("span");

    corazon.innerHTML = ["❤", "💚", "🤍", "✨"][
      Math.floor(Math.random() * 4)
    ];

    corazon.style.position = "fixed";
    corazon.style.left = Math.random() * 90 + "vw";
    corazon.style.top = Math.random() * 80 + "vh";
    corazon.style.fontSize = "25px";
    corazon.style.pointerEvents = "none";
    corazon.style.zIndex = "1000";

    document.body.appendChild(corazon);

    setTimeout(() => corazon.remove(), 2200);
  }

});
// ABRIR LA CARTA DE AMOR

const botonCarta = document.getElementById("abrirCarta");
const cartaAmor = document.getElementById("cartaAmor");

botonCarta.addEventListener("click", function() {

  botonCarta.classList.add("abierto");

  botonCarta.querySelector(".texto-boton").innerHTML =
    "Una cartita escrita con mucho amor ❤️";

  setTimeout(function() {
    cartaAmor.classList.add("visible");

    cartaAmor.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }, 700);

});