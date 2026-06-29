let pantalla = document.getElementById("pantalla");

function agregarNumero(numero) {
    pantalla.value += numero;
}

function agregarOperacion(operacion) {
    pantalla.value += operacion;
}

function calcular() {
    try {
        pantalla.value = eval(pantalla.value);
    } catch (error) {
        pantalla.value = "Error";
    }
}

function limpiar() {
    pantalla.value = "";
}