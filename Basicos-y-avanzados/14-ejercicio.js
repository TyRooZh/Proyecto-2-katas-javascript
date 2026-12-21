const words = [
  "code",
  "repeat",
  "eat",
  "sleep",
  "code",
  "enjoy",
  "sleep",
  "code",
  "enjoy",
  "sleep",
  "code",
];


function repeatCounter(list) {
  const contador = {}

  for (const item of list) {
    const word = item.toLowerCase()
    if (contador[word]) {
      contador[word]++
    } else {
      contador[word] = 1
    }

  }
  return contador
}

console.log(repeatCounter(words))
