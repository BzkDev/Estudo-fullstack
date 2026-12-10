// Crie uma função verificarPlaca que recebe o último dígito da placa de um veículo como argumento (um
// número de 0 a 9) e retorna uma mensagem indicando o dia de rodízio em São Paulo, com base no último
// dígito da placa.

function verificarPlaca(ultimoDigito) {
  let diaRodizio;
  switch (ultimoDigito) {
    case 1:
    case 2:
      diaRodizio = "Segunda-feira";
      break;
    case 3:
    case 4:
      diaRodizio = "Terça-feira";
      break;
    case 5:
    case 6:
      diaRodizio = "Quarta-feira";
      break;
    case 7:
    case 8:
      diaRodizio = "Quinta-feira";
      break;
    case 9:
    case 0:
      diaRodizio = "Sexta-feira";
      break;
    default:
      diaRodizio = "Dígito inválido";
  }
  return diaRodizio;
}

const ultimoDigitoPlaca = 3; // Exemplo de último dígito da placa
const resultado = verificarPlaca(ultimoDigitoPlaca);
console.log("Dia de rodízio:", resultado);
