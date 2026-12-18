const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];
function findLongestWord(stringList) {
  // Completar código
  let mayor = "";
  for (const item of stringList) {
    if (item.length > mayor.length) {
      mayor = item;
    }
  }
  return mayor
}

console.log(findLongestWord(avengers));