// Exercício 6: Semáforo de Trânsito
// Crie uma função mensagemSemaforo que recebe uma cor de semáforo como argumento (por exemplo,
// "vermelho", "amarelo" ou "verde") e retorna uma mensagem indicando a ação a ser tomada com base na cor
// do semáforo. Utilize o operador ternário para determinar a mensagem.

function mensagemSemaforo(cor) {
  const mensagem =
    cor === "vermelho"
      ? "Pare"
      : cor === "amarelo"
        ? "Atenção"
        : cor === "verde"
          ? "Siga"
          : "Cor inválida";
  return mensagem;
}
const corSemaforo = "vermelho"; // Exemplo de cor do semáforo
const resultado = mensagemSemaforo(corSemaforo);
console.log("Ação a ser tomada:", resultado);
