// Você está gerenciando uma equipe de vendedores e deseja avaliar o desempenho de cada vendedor com
// base em suas vendas mensais em relação a uma meta estabelecida. Escreva um programa
// desempenhoIndividualDeVendas que determine a categoria de desempenho de um vendedor com base no
// percentual alcançado em relação à meta. As categorias incluem "Excelente Desempenho" (para vendedores
// que alcançaram ou excederam a meta), "Muito Bom Desempenho" (para vendedores com vendas entre 90% e
// 99% da meta), "Bom Desempenho" (para vendedores com vendas entre 80% e 89% da meta), "Desempenho
// Satisfatório" (para vendedores com vendas entre 61% e 79% da meta) e "Desempenho Insatisfatório" (para
// vendedores com vendas abaixo de 60% da meta). Execute o código e informe a categoria de desempenho do
// vendedor com base nas vendas mensais e na meta de vendas estabelecida.

function desempenhoIndividualDeVendas(vendas) {
  const meta = 100; // Meta de vendas estabelecida
  const porcentagemAlcancada = (vendas / meta) * 100;

  if (porcentagemAlcancada >= 100) {
    console.log("Excelente Desempenho");
  } else if (porcentagemAlcancada >= 90 && porcentagemAlcancada < 100) {
    console.log("Muito Bom Desempenho");
  } else if (porcentagemAlcancada >= 80 && porcentagemAlcancada < 90) {
    console.log("Bom Desempenho");
  } else if (porcentagemAlcancada >= 61 && porcentagemAlcancada < 80) {
    console.log("Desempenho Satisfatório");
  } else {
    console.log("Desempenho Insatisfatório");
  }
}

const vendasMensais = 100;
desempenhoIndividualDeVendas(vendasMensais);
