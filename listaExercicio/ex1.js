// // Exercício 1: Verificação de Desconto
// Crie um programa verificaDesconto que verifique se um cliente tem direito a um desconto. Se o valor da
// compra for maior ou igual a R$ 100, o cliente recebe um desconto de 10%. Caso contrário, nenhum desconto
// é aplicado. O programa deve imprimir mensagens que retornem o se o cliente possui ou não o direito de
// retorno e o valor da compra no console.

function verificaDesconto(valorCompra) {
  if (valorCompra >= 100) {
    const desconto = valorCompra * 0.1;
    const valorComDesconto = valorCompra - desconto;
    console.log(
      `O cliente tem direito a um desconto de 10%. Valor da compra com desconto: R$ ${valorComDesconto.toFixed(2)}`,
    );
  } else {
    console.log(
      `O cliente não tem direito a desconto. Valor da compra: R$ ${valorCompra.toFixed(2)}`,
    );
  }
}

verificaDesconto(150); // Exemplo de uso com valor maior que 100
verificaDesconto(80); // Exemplo de uso com valor menor que 100
