const esPar = numero => numero % 2 === 0;

function pedirNumero() {
    const entrada = prompt("Ingresa un número entero:");
    return parseInt(entrada, 10);
}

const numero = pedirNumero();

if (isNaN(numero)) {
    console.log("Por favor ingresa un número válido.");
} else {
    if (esPar(numero)) {
        console.log(`El número ${numero} es PAR.`);
    } else {
        console.log(`El número ${numero} es IMPAR.`);
    }
}
