function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    if (de >= ate){
      alert('o terceiro campo deve possuir um numero maior que o do segundo campo');
    }
    if ((de - ate) < quantidade) {
      alert('O intervalo de numeros inserido nao corresponde a quantidade de numeros a sortear')
    }

    let sorteados = [];
    let numero;

    for (let i = 0; i < quantidade; i++){
        numero = obterNumeroAleatorio(de, ate);

        while(sorteados.includes(numero)){
            numero = obterNumeroAleatorio(de, ate);
        }
        sorteados.push(numero);
    }
  
  let resultado = document.getElementById('resultado');
  resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}`;
}

function alterarStatusBotao() {
    let botao = getElementById('btn-reiniciar');
    if (botao.classList.contains('container__botao-desabilitado')) {
      botao.classList.remove('container__botao-desabilitado');
      botao.classList.add('container__botao');
    } else {
      botao.classList.remove('container__botao');
      botao.classList.add('container__botao-desabilitado');
    }
  }

function obterNumeroAleatorio(min, max) {
   return parseInt(Math.random() * (max - min) + min);
}

function reiniciar() {
  document.getElementById('quantidade').value = '';
  document.getElementById('de').value = '';
  document.getElementById('ate').value = '';
  document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';
  alterarStatusBotao();
}
reiniciar()