alert("Calculador de notas");

let cantidadNotas = Number(prompt("¿Cuantas notas vas a ingresar?"));

let suma = 0;

for (let i = 1; i <= cantidadNotas; i++) {
    let nota = Number(prompt("Ingresa la nota " + i));
    suma += nota;
}

let promedio = suma / cantidadNotas;

console.log("El promedio es: " + promedio);
alert("Tu promedio es: " + promedio.);

if (promedio >= 6) {
    alert("Aprobado");
} else {
    alert("Desaprobado.");
}