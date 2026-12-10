// Exercício 7: Prioridade no Trânsito
// Crie uma função chamada coresDoSemaforo que recebe uma cor de semáforo como argumento (por
// exemplo, "vermelho", "amarelo" ou "verde") e retorna uma mensagem indicando se é seguro passar ou se é
// necessário parar.

function coresDoSemaforo(cor) {
  let mensagem;
  switch (cor) {
    case "vermelho":
      mensagem = "Pare";
      break;
    case "amarelo":
      mensagem = "Atenção";
      break;
    case "verde":
      mensagem = "Siga";
      break;
    default:
      mensagem = "Cor inválida";
  }
  return mensagem;
}
const corSemaforo = "roxo"; // Exemplo de cor do semáforo
const resultado = coresDoSemaforo(corSemaforo);
console.log("Ação a ser tomada:", resultado);
