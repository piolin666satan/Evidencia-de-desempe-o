let clave = "admin123";

//* creamos una funcion para pedir la contraseñas al usuario *//
function pedirContraseña() {
    return prompt("ingrese la contraseña: ")
}

function verificarContraseña(contraseña) {
    return contraseña === clave;
}

let intentos = 3;

while (intentos > 0) {
    let respuesta = pedirContraseña(); //se verifica si el usuario respondio algo
    if (verificarContraseña(respuesta)) {
        console.log("contraseña valida")
        break;  //este atributo saca del ciclo
    } else {
        intentos--; //lo que hace es restar intentos
        console.log(" Contraseña incorrecta. Te quedan " + intentos + " intentos .")
    }
}

if (intentos === 0) {
    console.log("acceso bloqueado demasiados intentos X")
}
