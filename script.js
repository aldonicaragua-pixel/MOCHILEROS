/* =========================
   CARRUSEL
========================= */

const hero = document.querySelector(".hero");

const imagenes = [
    "imagenes/Granada.jpg",
    "imagenes/Ometepe.png",
    "imagenes/San-Juan-Del-Sur.png",
    "imagenes/corn-island.png"
];

let indice = 0;

setInterval(() => {

    indice++;

    if (indice >= imagenes.length) {
        indice = 0;
    }

    hero.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,.35),
        rgba(0,0,0,.35)),
        url('${imagenes[indice]}')`;

}, 4000);


/* =========================
   BUSCADOR
========================= */

const buscador = document.getElementById("buscador");

if (buscador) {

    buscador.addEventListener("keypress", function(e){

        if(e.key === "Enter"){

            let destino = buscador.value.toLowerCase();

            if(destino.includes("masaya")){
                window.location.href = "masaya.html";
            }

            else if(destino.includes("leon") || destino.includes("león")){
                window.location.href = "leon.html";
            }

            else if(destino.includes("granada")){
                window.location.href = "granada.html";
            }

            else if(destino.includes("ometepe")){
                window.location.href = "Ometepe.html";
            }

            else if(destino.includes("san juan")){
                window.location.href = "san-juan-del-sur.html";
            }

            else if(destino.includes("corn")){
                window.location.href = "corn-island.html";
            }

            else{
                alert("Destino no encontrado");
            }

        }

    });

}


/* =========================
   CONTADOR AL HACER SCROLL
========================= */

const datos = document.querySelector(".estadisticas");

let animado = false;

function iniciarContador() {

    if (animado) return;

    const posicion = datos.getBoundingClientRect().top;
    const pantalla = window.innerHeight;

    if (posicion < pantalla - 100) {

        animado = true;

        const numeros = document.querySelectorAll(".dato h2");

        numeros.forEach(numero => {

            const objetivoTexto = numero.innerText;
            const objetivo = parseInt(objetivoTexto);

            let contador = 0;

            const intervalo = setInterval(() => {

                contador++;

                if (contador >= objetivo) {
                    contador = objetivo;
                    clearInterval(intervalo);
                }

                if (objetivoTexto.includes("%")) {
                    numero.innerText = contador + "%";
                }
                else if (objetivoTexto.includes("+")) {
                    numero.innerText = contador + "+";
                }

            }, 30);

        });

    }

}

window.addEventListener("scroll", iniciarContador);
window.addEventListener("load", iniciarContador);

/* =========================
   BOTÓN VOLVER ARRIBA
========================= */

window.addEventListener("DOMContentLoaded", () => {

    const btnArriba = document.getElementById("btnArriba");

    window.addEventListener("scroll", () => {

        if(window.scrollY > 100){

            btnArriba.style.display = "block";

        }else{

            btnArriba.style.display = "none";

        }

    });

    btnArriba.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

/* =========================
   VISOR DE IMÁGENES
========================= */

const imagenesGaleria = document.querySelectorAll(".destino-card img");

const visor = document.getElementById("visorImagen");

const imagenGrande = document.getElementById("imagenGrande");

const cerrarImagen = document.getElementById("cerrarImagen");

imagenesGaleria.forEach(imagen => {

    imagen.addEventListener("click", function(e){

        e.preventDefault();

        imagenGrande.src = this.src;

        visor.style.display = "flex";

    });

});

cerrarImagen.addEventListener("click", () => {

    visor.style.display = "none";

});

visor.addEventListener("click", (e) => {

    if(e.target === visor){

        visor.style.display = "none";

    }

});

/* =========================
   FORMULARIO DE CONTACTO
========================= */

const formulario = document.getElementById("formularioContacto");
const mensajeExito = document.getElementById("mensajeExito");

if(formulario){

    formulario.addEventListener("submit", function(e){

        e.preventDefault();

        const nombre =
            formulario.querySelector('input[type="text"]').value;

        const correo =
            formulario.querySelector('input[type="email"]').value;

        const mensaje =
            formulario.querySelector('textarea').value;

        const contacto = {
            nombre,
            correo,
            mensaje
        };

        let mensajes =
            JSON.parse(localStorage.getItem("mensajes")) || [];

        mensajes.push(contacto);

        localStorage.setItem(
            "mensajes",
            JSON.stringify(mensajes)
        );

        mensajeExito.innerText =
            "✅ Mensaje enviado correctamente";

        formulario.reset();

    });

}