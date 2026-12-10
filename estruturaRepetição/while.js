// Simulador de Aplicativo de Corrida

let nome = "joão";
let partida = "Avenida Paulista";
let destino = "Parque do Ibirapuera";

function registrar(nome) {
  while (true) {
    if (nome === "") {
      console.log("Preencha com o nome");
    } else if (typeof nome !== "string") {
      console.log("Nome inválido. Preencha com um nome válido");
    } else {
      console.log("Nome registrado com sucesso: " + nome);
      break;
    }
  }
}

selecionar(partida, destino);

function selecionar(partida, destino) {
  console.log("Selecionar o local de partida Partida e destino: ");

  while (partida !== destino) {
    if (partida === "" || typeof partida !== "string") {
      console.log("Local de partida inválido. Preencha com um local válido");
    } else if (destino === "" || typeof destino !== "string") {
      console.log("Local de destino inválido. Preencha com um local válido");
    } else {
      console.log(
        "Partida e destino selecionados com sucesso: " +
          partida +
          " -> " +
          destino,
      );
      break;
    }
  }
}
registrar(nome);
