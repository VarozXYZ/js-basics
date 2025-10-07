function esMayorDeEdad(edad) {
    if (edad >= 18) {
        return true;
    }
    return false;
}

// console.log(esMayorDeEdad(16));
// console.log(esMayorDeEdad(20));

function calificarNota(puntuacion) {
    if (puntuacion >= 60) {
        return "Aprobado";
    }
    return "Suspenso";
}

// console.log(calificarNota(10));
// console.log(calificarNota(60));

function obtenerEstacion(mes) {
    if (mes == 12 || mes == 1 || mes == 2) {
        return "Invierno"
    } else if (mes == 3 || mes == 4 || mes == 5) {
        return "Primavera";
    } else if (mes == 6 || mes == 7 || mes == 8) {
        return "Verano";
    } else if (mes == 9 || mes == 10 || mes == 11) {
        return "Otoño";
    } else {
        return "Mes inválido"
    }
}

// console.log(obtenerEstacion(2));
// console.log(obtenerEstacion(6));
// console.log(obtenerEstacion(10));

function obtenerDiaLaboral(dia) {
    switch (dia) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            return "Dia laboral";
        case 6:
        case 7:
            return "Fin de semana";
        default:
            return "Día inválido"
    }
}

// console.log(obtenerDiaLaboral(1));
// console.log(obtenerDiaLaboral(6));
// console.log(obtenerDiaLaboral(10));


function obtenerDiaLaboral2(dia) {
    const dias = {
        1: "Dia laboral",
        2: "Dia laboral",
        3: "Dia laboral",
        4: "Dia laboral",
        5: "Dia laboral",
        6: "Fin de semana",
        7: "Fin de semana",
    }

    return dias[dia] || 'Número inválido';
}

// console.log(obtenerDiaLaboral2(1));
// console.log(obtenerDiaLaboral2(6));
// console.log(obtenerDiaLaboral2(10));

function esPar(numero) {
    return numero % 2 === 0 ? "Par" : "Inpar";
}


function puedeConducir(edad, tieneCarnet) {
    if (edad >= 18 && tieneCarnet) {
        return true;
    } else return false;
}


function imprimirNumeros() {
    for (let i = 1; i < 10; i++) {
        console.log(i);
    }
}

// imprimirNumeros()

function sumarNumeros(n) {
    let suma = 0;
    for (let i = 0; i <= n; i++) {
        suma += i;
    }
    return suma;
}

// console.log(sumarNumeros(10));
// console.log(sumarNumeros(5));

function contarRegresivo(n) {
    while (n > 0) {
        console.log(n);
        n--;
    }
}

// contarRegresivo(5);

function adivinarNumero(intentoUsuario) {
    const numeroSecreto = Math.floor(Math.random() * 10 + 1)
    let intentosRealizado = 0;
    let i = 0

    console.log("Intentando adivinar mensaje");
    do {
        console.log(`Probando con ${intentoUsuario.length} intentos`);
        if (i >= intentoUsuario.length) break;
        const intento = intentoUsuario[i];
        intentosRealizado++;

        if (intento < numeroSecreto) {
            console.log(`Intento ${intentosRealizado}: Demasiado bajo`);
        } else if (intento > numeroSecreto) {
            console.log(`Intento ${intentosRealizado}: Demasiado alto`);
        } else {
            console.log(`Número correcto! Has acertado en ${intentosRealizado} intentos`);
            return;
        }

        i++;
    } while (i <= intentoUsuario.length);

    console.log(`No has adivinado el número. La respuesta era: ${numeroSecreto}`);
}

// adivinarNumero([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])

function encontrarMayor(numeros) {
    if (numeros.length === 0) return null;

    let mayor = numeros[0];

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > mayor) {
            mayor = numeros[i]
        }
    }
    return mayor;
}

// console.log(encontrarMayor([1, 5, 12, 42, 7]));

function calcularPotencia(base, exponente) {
    let result = 1;
    let i = 0;

    while (i < exponente) {
        result = result * base;
        i++;
    }
    return result;
}

console.log(calcularPotencia(2, 3));