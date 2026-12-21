const names = [
  "Peter",
  "Steve",
  "Tony",
  "Natasha",
  "Clint",
  "Logan",
  "Xabier",
  "Bruce",
  "Peggy",
  "Jessica",
  "Marc",
];
function nameFinder(nameList, nombre) {
  // Completar
  for (const item of nameList) {
    if (item.toLowerCase() === nombre.toLowerCase()) {
      return true;
    }
  }
  return false;
}

console.log(nameFinder(names, "Leyre"));
console.log(nameFinder(names, "xabier"));
console.log(nameFinder(names, "XABIER"));
