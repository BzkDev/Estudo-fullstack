function categoriaCliente() {

  const pontuacaoFidelidade = Math.floor(Math.random() * 101); // Gera um número aleatório entre 0 e 100
  console.log("Pontuação de fidelidade do cliente:", pontuacaoFidelidade);

  if (pontuacaoFidelidade >= 85) {
    console.log("Cliente Premium");
  } else if (pontuacaoFidelidade >= 50) {
    console.log("Cliente Regular");
  } else {
    console.log("Cliente Comum");
  }
}


categoriaCliente(90); // Retorna "Cliente Premium"
