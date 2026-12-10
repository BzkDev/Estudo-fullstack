// Exercício 5: Verificação de Velocidade
// Crie uma função chamada verificarVelocidade que recebe a velocidade de um veículo como argumento e
// retorna true se o veículo estiver dentro do limite de velocidade (limite igual ou inferior a 80 km/h) e false caso
// contrário, utilizando o operador ternário.

function verificarVelocidade(velocidade) {
  const limiteVelocidade = velocidade <= 80 ? true : false; // Limite de velocidade em km/h
  return limiteVelocidade;
}
const velocidadeVeiculo = 90; // Exemplo de velocidade do veículo
const resultado = verificarVelocidade(velocidadeVeiculo);
console.log("O veículo está dentro do limite de velocidade?", resultado);
