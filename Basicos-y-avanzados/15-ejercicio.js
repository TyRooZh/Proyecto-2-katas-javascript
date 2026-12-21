const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

function productInclude(list) {

  for (const item of list) {
    if (item.includes("Camiseta")) {
      console.log(item)
    }
  }
}
productInclude(products)