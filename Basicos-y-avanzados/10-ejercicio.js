const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(numberList) {
  // Completar
  let total = 0;
  for (const item of numberList) {
    total += item
  }

  const promedio = total / numberList.length

  return promedio
}

console.log(average(numbers))
