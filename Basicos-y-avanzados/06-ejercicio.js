/* 1.1 Crea un bucle for que vaya desde 0 a 9 y muestra el valor de i por consola.

1.2 Crea un bucle for que vaya desde 0 a 9 y muestra el valor de i por consola solo
cuando el resto del numero dividido entre 2 sea 0.

1.3 Crea un bucle para conseguir dormir contando ovejas.
Este bucle tiene que dar 10 vueltas, es decir, 10 console.log.
Muestra por consola un mensaje diciendo 'Intentando dormir 🐑' en cada vuelta del bucle
y cambia el mensaje en la décima vuelta a '¡Dormido!'. */

// 1.1. 

const numeros = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

for (let i = 0; i < numeros.length; i++) {
  const numero = numeros[i]
  console.log(numero)
}

console.log("---------------")

// 1.2.

let moduloCero = 0;

for (let i = 0; i < numeros.length; i++) {
  const numero = numeros[i];
  let modulo = numero % 2;

  if (modulo === 0) {
    console.log("El numero " + numero + " es par")
    moduloCero++
  }
}

console.log("Hay " + moduloCero + " números pares")

console.log("---------------")

// 1.3. 

for (let i = 0; i < 10; i++) {
  if (i < 9) {
    console.log("Intentando dormir 🐑")
  } else {
    console.log("¡Dormido!")
  }
}

