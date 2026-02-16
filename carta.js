const sobre = document.getElementById("sobre");
const titulo = document.getElementById("titulo");
const mensaje = document.getElementById("mensaje");

const textoTitulo = "¡Feliz Cumpleaños, Kahory! ";

const textoCarta = `
¡Para ti! 

¿Cómo estás? Quería tomarme un momento para decirte que eres especial y que quería hacer algo bonito para tu cumpleaños. 
La verdad es que no sé cómo estás estos días. No tuvimos mucho contacto últimamente y no sé si tienes teléfono. 
Si lo tienes, pásamelo para poder escribirte y charlar un rato. 

Admiro mucho tu creatividad. Me encanta cómo pintas y dibujas, cómo combinas colores y experimentas con técnicas nuevas. 
Yo no sé pintar ni dibujar muy bien, mis dibujos suelen quedar medio tiesos, jajaja. 
Por eso me gusta tanto cómo lo haces tú, porque le pones tanto cuidado y dedicación a lo que haces.

Quería que supieras que esta carta es un regalo hecho por mí, con todo mi tiempo y cariño. 
Fueron días que dediqué para poder hacer algo bonito. Además, hay una pequeña sorpresa más. 💖

Este mes he estado muy ocupada porque me uní a un grupo de caporal. 
A veces es un poco cansado y me lastimo practicando, pero me esfuerzo mucho y pongo todo mi corazón en ello. 
Me encantaría algún día mostrarte cómo bailo, aunque me daría mucha vergüenza. kahory… no veas bailar, en serio. 😅

Además, estoy tomando clases de programación. 
Gracias a eso, pude hacer esta carta de una manera más especial. ✨


Gracias por las risas, los momentos tranquilos y hasta por esos pequeños malentendidos que a veces tenemos. 
Espero que tu cumpleaños sea lindo, lleno de alegría, y que puedas disfrutarlo con tu familia y con las personas que aprecias. 
Espero volver a encontrarme contigo en algún momento de este mes, o si no, esperar a que inicien las clases.  

¡Te quiero mucho, Kahory! 
`;



let i = 0;
let j = 0;
let abierto = false; // control para que solo abra una vez

// Click SOLO en el sobre
sobre.addEventListener("click", (e) => {
  // Ignorar clicks dentro de la carta o del botón
  if(e.target.closest(".carta") || e.target.closest(".btn-sorpresa")) return;

  if(abierto) return;
  abierto = true;
  sobre.classList.add("abierto");

  escribirTitulo();
});

function escribirTitulo(){
  if(i < textoTitulo.length){
    titulo.innerHTML += textoTitulo.charAt(i);
    i++;
    setTimeout(escribirTitulo, 60);
  } else {
    setTimeout(escribirCarta, 400);
  }
}

function escribirCarta(){
  if(j < textoCarta.length){
    mensaje.innerHTML += textoCarta.charAt(j);
    j++;
    mensaje.parentElement.scrollTop = mensaje.parentElement.scrollHeight;
    setTimeout(escribirCarta, 20);
  }
}



