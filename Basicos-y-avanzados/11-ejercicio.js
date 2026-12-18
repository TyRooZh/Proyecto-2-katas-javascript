const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
  // Completar
  let total = 0;

  for (const item of list) {
    if (typeof item === "string") {
      total += item.length;
    } else {
      total += item;
    }
  }

  const promedio = total / list.length;
  return promedio
}
console.log(averageWord(mixedElements))

