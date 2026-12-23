/*3.1 Multiplica 10 por 5 y muestra el resultado mediante console.
3.2 Divide 10 por 2 y muestra el resultado en un console.
3.3 Muestra mediante un console el resto de dividir 15 por 9.
3.4 Usa el correcto operador de asignación que resultará en o = 15,
teniendo dos variables p = 10 y j = 5.
3.5 Usa el correcto operador de asignación que resultará en i = 50,
teniendo dos variables c = 10 y m = 5.
*/

let numA = 10;
let numB = 5

const multiplicacion = numA * numB;
console.log(multiplicacion);

console.log("---------------")

numA = 10;
numB = 2;
const division = numA / numB;
console.log(division);

console.log("---------------")

numA = 15;
numB = 9;
const resto = numA % numB;

console.log(resto)

console.log("---------------")

const p = 10;
const j = 5;
let o = p;
o += j;
console.log(o)


console.log("---------------")

const c = 10;
const m = 5;
let i = c;
i *= m
console.log(i)
