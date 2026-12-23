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
  for (let i = 0; i < nameList.length; i++) {
    if (nameList[i].toLowerCase() === nombre.toLowerCase()) {
      return [true, i];
    }
  }
  return false;
}

console.log(nameFinder(names, "Leyre"));
console.log(nameFinder(names, "xabier"));
console.log(nameFinder(names, "XABIER"));
