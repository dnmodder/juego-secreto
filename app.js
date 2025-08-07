let listaNumerosSorteados = [];
let numeroSecreto = 0;
let intentos = 0;
let numeroLimite = 10;


function asignarTextoElemento(elemento, texto) {
    document.querySelector(elemento).innerHTML = texto;
}

function verificarIntento() {
    let numeroDeUsuario = document.getElementById('valorUsuario').value;
    if (numeroDeUsuario == numeroSecreto) {
        asignarTextoElemento('p', `¡Felicidades! ¡Acertaste en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}!`);
        document.getElementById('reiniciar').disabled = false;
        document.getElementById('intentar').disabled = true;
    } else {
        // el usuario no ha acertado
        if (numeroDeUsuario < numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es mayor que ' + numeroDeUsuario);
        } else {
            asignarTextoElemento('p', 'El número secreto es menor que ' + numeroDeUsuario);
        }
        intentos++;
        limpiarCampoDeTexto();
    }
}

function limpiarCampoDeTexto() {
    valorUsuario = document.getElementById('valorUsuario');
    valorUsuario.value = '';
    valorUsuario.focus();
}

function condicionesIniciales() {
    // Asignar el texto del título
    asignarTextoElemento('h1', 'Juego del número secreto');
    // Asignar el texto del párrafo
    asignarTextoElemento('p', 'Indica un número del 1 al 10');
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    // Deshabilitar el botón de reiniciar
    document.getElementById('reiniciar').disabled = true;
    document.getElementById('intentar').disabled = false;
    // Limpiar la caja de texto
    limpiarCampoDeTexto();
    // Indicar mensaje de intervalo de números
    condicionesIniciales();
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * 10) + 1;
    console.log(listaNumerosSorteados);
    console.log(numeroGenerado);

    if (listaNumerosSorteados.length === numeroLimite) {
        // Si ya se han sorteado todos los números, reiniciar la lista
        asignarTextoElemento('p', 'Todos los números han sido sorteados.');
        document.getElementById('intentar').disabled = true;
        document.getElementById('reiniciar').disabled = true;
        document.getElementById('valorUsuario').disabled = true;
        return 0; // Retornar 0 para indicar que no hay más números disponibles
    } else {
        // Si no, continuar con el número generado
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            // Si el número ya ha sido sorteado, volver a generar
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

condicionesIniciales();