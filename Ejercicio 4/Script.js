function mostrarInstrucciones() {
    console.log("Bienvenido al Juego del Número Secreto ");
    console.log("Debes adivinar un número del 1 al 10.");
    console.log("Tienes 3 intentos. ¡Mucha suerte!\n");
}


const esCorrecto = (num, secreto) => num === secreto;

let secreto = 7;

mostrarInstrucciones();

let intentos = 3;
while (intentos > 0) {
    let entrada = prompt(`Te quedan ${intentos} intentos. Ingresa tu número:`);
    let numero = parseInt(entrada, 10);

    if (isNaN(numero) || numero < 1 || numero > 10) {
        console.log(" Por favor ingresa un número válido entre 1 y 10.");
        continue; 
    }

    if (esCorrecto(numero, secreto)) {
        console.log(`¡Felicidades! Adivinaste el número secreto ${secreto}.`);
        break; 
    } else {
        console.log(" Número incorrecto.");
    }

    intentos--;
}

if (intentos === 0) {
    console.log(`Has perdido. El número secreto era ${secreto}.`);
}
