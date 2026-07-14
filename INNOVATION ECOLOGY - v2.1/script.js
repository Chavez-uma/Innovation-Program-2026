let humedad = 30;
let aspersorEncendido = false;
let contadorSubida = 0;
let contadorBajada = 0;
function mostrarDecision(titulo, mensaje) {

    tituloDecision.textContent = titulo;
    mensajeDecision.textContent = mensaje;

    modalDecision.style.display = "flex";

}
function actualizarHumedad() {
if (humedad == 55) {
    mostrarDecision(
        "💧 Humedad óptima",
        "La humedad alcanzó el 55%. ¿Desea continuar el riego?"
    );
}
}
function actualizarSistema() {

    // Hora actual
    const ahora = new Date();

    document.getElementById("hora").textContent =
        ahora.toLocaleTimeString();
        if (humedad <= 30) {
    aspersorEncendido = true;
}

if (humedad >= 60) {
    aspersorEncendido = false;
}
if (aspersorEncendido) {

    contadorSubida++;

    if (contadorSubida >= 5) {
        humedad++;
        contadorSubida = 0;
    }

} else {

    contadorBajada++;

    if (contadorBajada >= 7) {
        humedad--;
        contadorBajada = 0;
    }

}
    document.getElementById("humedad").textContent = humedad + "%";
    const textoHumedad = document.getElementById("humedad");
    if (humedad <= 30){

    textoHumedad.style.color = "#ff4d4d";

}else if(humedad <=55){

    textoHumedad.style.color = "#f4c542";

}else{

    textoHumedad.style.color = "#39d353";

}
    document.getElementById("nivelHumedad").style.width = humedad + "%";
    const barra = document.getElementById("nivelHumedad");

if (humedad <= 30) {

    barra.style.background = "#ff4d4d";

} else if (humedad <= 55) {

    barra.style.background = "#f4c542";

} else {

    barra.style.background = "#39d353";

}

    // Temperatura aleatoria entre 20 y 30
    let temperatura = Math.floor(Math.random() * 11) + 20;

    document.getElementById("temperatura").textContent = temperatura + " °C";

    // Estado automático
    if (aspersorEncendido) {
        document.getElementById("estado").textContent = "Encendido";
    } else {
        document.getElementById("estado").textContent = "Apagado";
    }

}

// Ejecuta una vez al abrir
actualizarSistema();

// Luego cada segundo
setInterval(actualizarSistema, 1000);
setInterval(actualizarHumedad, 1000);
const modal = document.getElementById("bienvenida");
const cerrarModal = document.getElementById("cerrarModal");
const sistema = document.getElementById("sistema");
const modalDecision = document.getElementById("modalDecision");
const tituloDecision = document.getElementById("tituloDecision");
const mensajeDecision = document.getElementById("mensajeDecision");

const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");

cerrarModal.addEventListener("click", () => {
    modal.style.display = "none";
    sistema.style.display = "block";
});
btnSi.addEventListener("click", () => {
    modalDecision.style.display = "none";
    aspersorEncendido = true;
decisionPendiente = false;

});
btnNo.addEventListener("click", () => {
    aspersorEncendido = false;
modalDecision.style.display = "none";
});
modal.style.display = "flex";