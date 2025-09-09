let totalGeral = 0;
let quantidadeFoneDeOuvido = 0;
let quantidadeCelular = 0;
let quantidadeOculusVR = 0;

document.getElementById('lista-produtos').inneHTML = '';
document.getElementById('valor-total').textContent = `R$${0}`;

function adicionar() {
  let listaProdutos = document.getElementById('lista-produtos');
  let produto = document.getElementById('produto').value;
  let nomeProduto = produto.split('-') [0];
  let valorUnitario = produto.split('R$') [1];
  let quantidade = document.getElementById('quantidade').value;
  let campoTotal = document.getElementById('valor-total');
  let preco = valorUnitario * quantidade;
  totalGeral = totalGeral + preco;
  campoTotal.textContent = `R$${totalGeral}`;

  if(nomeProduto == 'Fone de ouvido ') {
    quantidadeFoneDeOuvido = parseInt(quantidade) + quantidadeFoneDeOuvido;
  } else {
      if (nomeProduto == 'Celular ') {
      quantidadeCelular = parseInt(quantidade) + quantidadeCelular;
    } else {
        if (nomeProduto == 'Oculus VR ') {
        quantidadeOculusVR = parseInt(quantidade) + quantidadeOculusVR;
        } else {
        }
      }
    }


  if (quantidadeFoneDeOuvido <= 99 && quantidadeCelular <= 99 && quantidadeOculusVR <= 99) {
    listaProdutos.innerHTML = listaProdutos.innerHTML + `<section class="carrinho__produtos__produto">
              <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
            </section>`;
  } else {
    if (quantidadeFoneDeOuvido > 99) {
    alert(`O produto ${nomeProduto} excedeu a quantidade maxima de 99 unidades.`)
    campoTotal.textContent = `R$${totalGeral - preco}`;
    totalGeral = totalGeral - preco;
    quantidadeFoneDeOuvido = quantidadeFoneDeOuvido - quantidade;
    } else {
      if (quantidadeCelular > 99) {
        alert(`O produto ${nomeProduto} excedeu a quantidade maxima de 99 unidades.`)
        campoTotal.textContent = `R$${totalGeral - preco}`;
        totalGeral = totalGeral - preco;
        quantidadeCelular = quantidadeCelular - quantidade;
      } else {
        if (quantidadeOculusVR > 99) {
          alert(`O produto ${nomeProduto} excedeu a quantidade maxima de 99 unidades.`)
          campoTotal.textContent = `R$${totalGeral - preco}`;
          totalGeral = totalGeral - preco;
          quantidadeOculusVR = quantidadeOculusVR - quantidade;
        }
      }
    }
  }

  }


  function limpar() {
      totalGeral = 0;
      document.getElementById('lista-produtos').innerHTML = '';
      document.getElementById('valor-total').textContent = 'R$ 0';
      quantidadeFoneDeOuvido = 0;
      quantidadeCelular = 0;
      quantidadeOculusVR = 0;
      preco = 0;
      valorUnitario = 0;
      quantidade = 0;
  }
