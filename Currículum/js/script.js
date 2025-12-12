document.addEventListener("DOMContentLoaded", () => {

alert("¡Bienvenido a mi CV!");

    const saludo = document.createElement("div");
    saludo.className = "alert alert-primary text-center";
    saludo.innerText = "¡Gracias por visitar mi CV!";
    document.body.prepend(saludo);

    const btnMensaje = document.createElement("button");
    btnMensaje.innerText = "Haz clic para saber más sobre mí";
    btnMensaje.className = "btn btn-success d-block mx-auto mt-3";
    btnMensaje.addEventListener("click", () => {
        alert("Soy una estudiante apasionada por la tecnología, el aprendizaje y la innovación");
    });
    document.body.appendChild(btnMensaje);

    const header = document.querySelector("header");
    header.addEventListener("click", () => {
        header.style.color = header.style.color === "crimson" ? "#f5f7fa" : "crimson";
    });

    const toggleThemeBtn = document.createElement("button");
    toggleThemeBtn.innerText = "Cambiar modo oscuro / claro";
    toggleThemeBtn.className = "btn btn-dark d-block mx-auto mt-3";
    document.body.appendChild(toggleThemeBtn);

    toggleThemeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    const reloj = document.createElement("div");
    reloj.id = "reloj";
    document.body.appendChild(reloj);

    function actualizarHora() {
        const ahora = new Date();
        reloj.innerText = "Hora actual: " + ahora.toLocaleTimeString();
    }
    setInterval(actualizarHora, 1000);
    actualizarHora();

    const foto = document.querySelector("#skillmap img");
    if (foto) {
        foto.addEventListener("mouseenter", () => {
            foto.style.transform = "scale(1.1)";
            foto.style.transition = "transform 0.3s ease";
        });
        foto.addEventListener("mouseleave", () => {
            foto.style.transform = "scale(1)";
        });
    }
});

const btnContador = document.createElement("button");
btnContador.innerText = "Haz clic para contar";
btnContador.className = "btn btn-primary d-block mx-auto mt-3";
document.body.appendChild(btnContador);

const contadorTexto = document.createElement("p");
contadorTexto.className = "text-center mt-2";
contadorTexto.innerText = "Has hecho clic 0 veces.";
document.body.appendChild(contadorTexto);

let contador = 0;

btnContador.addEventListener("click", () => {
    contador++;
    contadorTexto.innerText = `Has hecho clic ${contador} ${contador === 1 ? "vez" : "veces"}.`;
});