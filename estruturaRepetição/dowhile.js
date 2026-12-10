let reproduzido = true;
let entrada = "4";

function reproduzirFilme() {
  console.log("Apertou o Play");
}

function pausarFilme() {
  console.log("Apertou o Pause");
}

function sairFilme() {
  console.log("Apertou o Sair");
}

function opcoesConfiguracao(entrada) {
  do {
    console.log("Escolha uma opção: 1 - Play, 2 - Pause, 3 - Sair");
    console.log(`Opção selecionada: ${entrada}`);
    if (entrada === "1") {
      reproduzirFilme();
      reproduzido = false;
    } else if (entrada === "2") {
      pausarFilme();
      reproduzido = false;
    } else if (entrada === "3") {
      sairFilme();
      reproduzido = false;
    } else {
      console.log("Opção inválida. Tente novamente.");
      break;
    }
  } while (reproduzido);
}

reproduzirFilme();
opcoesConfiguracao(entrada);
