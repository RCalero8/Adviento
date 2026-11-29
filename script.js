// Una línea por día, en orden
const FECHA_PRUEBA = null;
const sorpresas = [
    {
        texto:
            "Papá y mamá, el mejor regalo de este Adviento es disfrutarlo a vuestro lado. ¡Comenzamos la magia!",
    }, // 1
    {
        texto:
            "Como en la entrada de Walt Disney Studios, hoy abrimos la puerta a la ilusión, pero la gran aventura se hace esperar un día más.",
        archivos: ["media/dia2.jpg"],
    }, // 2
    {
        texto:
            "'Porque tú eres mi persona favorita...' 🎶 Hoy toca recordar esa canción y guardar la sorpresa para un poquito más tarde. ¡La espera vale la pena!",
        archivos: ["media/dia3.mp3"],
    }, // 3
    {
        texto:
            "Guarda este dulce momento en el corazón... ¡La sorpresa de hoy se disfruta mejor en compañía!",
        archivos: ["media/dia4.jpg"],
    }, // 4
    {
        texto:
            "Una pequeña sorpresa para endulzar el día... ¡o para disfrutar de un gran plan juntos!",
    }, // 5
    {
        texto:
            "Porque querer como nos queremos es el mejor regalo de estas fiestas. Dale al play y déjate llevar por esta canción",
        archivos: ["media/dia6.mp3"],
    }, // 6
    {
        texto:
            "Una semana entera acumulando ilusión... ¡Ya queda un día menos para descubrir la gran sorpresa!",
    }, // 7
    {
        texto:
            "Un día marcado en el calendario por la tradición y los buenos momentos. ¡Disfruta de este recuerdo mientras guardas la sorpresa un poquito más!",
        archivos: ["media/dia81.jpg", "media/dia82.jpg"],
    }, // 8
    {
        texto:
            "Porque los mejores momentos no cuestan dinero, sino la mejor compañía. ¡Disfruta de la canción y ten paciencia con la sorpresa!",
        archivos: ["media/dia9.mp3"],
    }, // 9
    { texto: "🎟️ Vale por una tarde de peli, manta y chocolate caliente" }, // 10, // 10
    {
        texto: "¡Mirad cómo hemos cambiado! 😄",
        archivos: ["media/dia11a.jpeg", "media/dia11b.jpg"],
    }, // 11, // 11
    { texto: "Mirad qué foto he encontrado", archivos: ["media/dia12.jpg"] }, // 12
    { texto: "Mi cancion favoritoa", archivos: ["media/dia13.mp3"] }, // 13
    { texto: "Gracias por cuidarme, por escucharme y por quererme" }, // 14
    { texto: "Villancico en directo 🎶", archivos: ["media/dia15.mp4"] }, // 15
    {
        // 16
        texto: "¿Quién eres?",
        para: {
            Mamá: {
                texto: "Mamá, esto es para ti. ¡Feliz Cumpleaños!",
                archivos: ["media/dia16mama.mp4"],
            },
            Papá: {
                texto: "Papá, esto es para ti",
                archivos: ["media/dia16papa.jpg"],
            },
        },
    },
    { texto: "¿La cocinamos juntos?", archivos: ["media/dia17.jpg"] }, // 17
    { texto: "Vale por una tarde de peli y manta 🍿" }, // 18
    {
        texto: "Cómo hemos cambiado",
        archivos: ["media/dia19a.JPG", "media/dia19b.jpg"],
    }, // 19
    { texto: "Os admiro. Gracias por todo", archivos: ["media/dia20.mp3"] }, // 20
    { texto: "Siempre juntos", archivos: ["media/dia21.jpg"] }, // 21
    { texto: "Vale por un paseo para ver las luces ✨" }, // 22
    { texto: "Nuestros mejores momentos", archivos: ["media/dia23.mp4"] }, // 23
    {
        texto: "¡Feliz Nochebuena! Os quiero muchísimo ❤️",
        archivos: ["media/dia24.mp4"],
    }, // 24
];

const calendario = document.getElementById("calendario");
const carta = document.getElementById("carta");
const titulo = document.getElementById("titulo");
const contenido = document.getElementById("contenido");
const mensaje = document.getElementById("mensaje");

for (let dia = 1; dia <= 24; dia++) {
    const puerta = document.createElement("button");
    puerta.className = "puerta";
    puerta.setAttribute("aria-label", "Puerta del día " + dia);
    puerta.innerHTML = '🎁<span class="hoja">' + dia + "</span>";
    puerta.addEventListener("click", function () {
        abrir(dia, puerta);
    });
    calendario.appendChild(puerta);
}
function abrir(dia, puerta) {
    const hoy = FECHA_PRUEBA || new Date();
    const fecha = new Date(2026, 11, dia);
    const esPronto = hoy < fecha;
    titulo.textContent = "Día " + dia;
    puerta.classList.add("abierta");

    // Esperamos a que la puerta termine de abrirse
    setTimeout(function () {
        if (esPronto) {
            mostrar({
                texto: "Hoy es un gran día para guardar la ilusión... ¡La sorpresa llegará a su debido tiempo! Vuelve el " + dia + " de diciembre.",
            });
            // Al cerrar el mensaje, la puerta se cierra
            carta.addEventListener("close", function () {
                puerta.classList.remove("abierta");
            }, { once: true });
        } else {
            mostrar(sorpresas[dia - 1]);
        }
        carta.showModal();
    }, 900);
}
function mostrar(sorpresa) {
    contenido.innerHTML = "";
    mensaje.textContent = sorpresa.texto;

    // Día con sorpresas separadas: un botón por persona
    if (sorpresa.para) {
        Object.keys(sorpresa.para).forEach(function (nombre) {
            const boton = document.createElement("button");
            boton.textContent = "Soy " + nombre.toLowerCase();
            boton.addEventListener("click", function () {
                mostrar(sorpresa.para[nombre]);
            });
            contenido.appendChild(boton);
        });
    }

    (sorpresa.archivos || []).forEach(function (archivo) {
        const nombre = archivo.toLowerCase();
        let etiqueta = "img";
        if (nombre.endsWith(".mp4")) etiqueta = "video";
        if (nombre.endsWith(".mp3") || nombre.endsWith(".m4a")) etiqueta = "audio";

        const elemento = document.createElement(etiqueta);
        elemento.src = archivo;
        if (etiqueta === "img") {
            elemento.alt = "Foto sorpresa";
        } else {
            elemento.controls = true;
            elemento.playsInline = true;
        }

        const enlace = document.createElement("a");
        enlace.href = archivo;
        enlace.download = archivo.split("/").pop();
        enlace.textContent = "⬇️ Descargar";

        contenido.append(elemento, enlace);
    });
}

document.getElementById("cerrar").addEventListener("click", function () {
    carta.close();
});

// Al cerrar, se para la música o el vídeo
carta.addEventListener("close", function () {
    contenido.innerHTML = "";
});
