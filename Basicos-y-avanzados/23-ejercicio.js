const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

const peliculasPequeñas = []
const peliculasMedianas = []
const peliculasGrandes = []

for (const item of movies) {
  if (item.durationInMinutes >= 100 && item.durationInMinutes <= 200) {
    peliculasMedianas.push(item)
  } else if (item.durationInMinutes > 200) {
    peliculasGrandes.push(item)
  } else {
    peliculasPequeñas.push(item)
  }
}

console.log("Las peliculas de menos de 100 minutos son: ", peliculasPequeñas)
console.log("Las peliculas de mas de 100 minutos y menos de 200 son: ", peliculasMedianas)
console.log("Las peliculas de mas de 200 minutos son: ", peliculasGrandes)
