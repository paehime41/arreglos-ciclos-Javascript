// Arreglo con 5 elementos

let frutas = ["Manzana", "Plátano", "Naranja", "Pera", "Uva"];

// Accedemos al tercer elemento del arreglo 

console.log("Tercer elemento:", frutas[2]);

// Agregamos un nuevo elemento

frutas.push("Sandía");
console.log("Arreglo después de push:", frutas);

// Eliminar el último elemento

frutas.pop();
console.log("Arreglo después de pop:", frutas);


// Ciclo for

console.log("Recorrido con for:");
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

// Ciclo forEach

console.log("Recorrido con forEach:");
frutas.forEach(function (fruta) {
    console.log(fruta);
});

// Dos arreglos de números 

let numeros1 = [1, 2, 3, 4, 5];
let numeros2 = [4, 5, 6, 7];

// concatenar los dos arreglos en uno solo

let union = numeros1.concat(numeros2);
console.log("Unión:", union);

// Diferencia en numero1 y numero2

let diferencia = numeros1.filter(numero => !numeros2.includes(numero));
console.log("Diferencia:", diferencia);


// Filtro para mostrar solo los numeros mayores a 10 dentro de un arreglo

let numerosGrandes = union.filter(numero => numero > 10);
console.log("Números mayores a 10:", numerosGrandes);

// Ciclo while que sume los numeros del 1 al 10 

let suma = 0;
let contador = 1;

while (contador <= 10) {
    suma += contador;
    contador++;
}

console.log("Suma del 1 al 10:", suma);

// Ciclo do/while

let numero = 5;

do {
    console.log(numero);
    numero++;
} while (numero <= 15);

// for anidado 

for (let i = 1; i <= 5; i++) {
    console.log("Tabla del", i);
    for (let j = 1; j <= 5; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}