const duplicates = [
  "sushi",
  "pizza",
  "burger",
  "potatoe",
  "pasta",
  "ice-cream",
  "pizza",
  "chicken",
  "onion rings",
  "pasta",
  "soda",
];



function removeDuplicates(list) {
  // Completar
  const sinDuplicados = []

  for (const item of list) {
    if (!sinDuplicados.includes(item)) {
      sinDuplicados.push(item)
    }
  }

  return sinDuplicados

}

console.log(removeDuplicates(duplicates))

