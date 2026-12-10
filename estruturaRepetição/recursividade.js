// // recursividade string
// function recursividade(string) {
//   if (string === "") {
//     return 0;
//   }

//   return 1 + recursividade(string.substring(1));
// }
// console.log(recursividade("string")); // Output: 6

const carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2024,
  portas: {
    dianteiras: 2,
    traseiras: 2,
    pneus: 4,
    abs: "Sim tem sistema de freio abs",
    airbag: true,
  },
};

function imprimirObjeto(objeto) {
  const keys = Object.keys(objeto);
  if (keys.length === 0) {
    return;
  }
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const value = objeto[key];
    if (typeof value === "object") {
      imprimirObjeto(value);
    } else {
      console.log(`${key}: ${value}`);
    }
  }
}
imprimirObjeto(carro);
