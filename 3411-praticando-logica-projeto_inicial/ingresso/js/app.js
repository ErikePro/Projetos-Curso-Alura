
function comprar() {
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);
    let quantidadePista = parseInt(document.getElementById('qtd-pista').textContent)
    let quantidadeSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    let quantidadeInferior = parseInt(document.getElementById('qtd-inferior').textContent);

    function comprarPista() {
        quantidadePista = quantidadePista - quantidade;
        if (quantidadePista <= 0) {
            alert('Ingresso esgotado!')
        } else { 
            document.getElementById('qtd-pista').textContent = quantidadePista;
            alert(quantidadePista);
        }
    }

    function comprarSuperior() {
        quantidadeSuperior = quantidadeSuperior - quantidade;
        if (quantidadeSuperior <= 0) {
            alert('Ingresso esgotado!')
        } else {
            document.getElementById('qtd-superior').textContent = quantidadeSuperior;
            alert(quantidadeSuperior);
        }

    }
    

    function comprarInferior() {
        quantidadeInferior = quantidadeInferior - quantidade;
        if (quantidadeInferior <= 0) {
            alert('Ingresso esgotado!')
        } else {
            document.getElementById('qtd-inferior').textContent = quantidadeInferior;
            alert(quantidadeInferior);
        }
    }

    if (tipoIngresso == 'pista' && quantidadePista >= 0 && quantidade > 0) {
        if (quantidade > quantidadePista) {
        alert('Quantidade insuficiente de ingressos!')
        } else {
            comprarPista()
        }
    } else {
        if (tipoIngresso == 'superior' && quantidadeSuperior >= 0 && quantidade > 0) {
            if (quantidade > quantidadeSuperior) {
                alert('Quantidade insuificiente de ingressos!')
            } else {
                comprarSuperior()
            }
        } else {
            if (tipoIngresso == 'inferior' && quantidadeInferior >= 0 && quantidade > 0) {
                if (quantidade > quantidadeInferior) {
                    alert('Quantidade insuficiente de ingressos!')
                } else {
                    comprarInferior()
                }
            } else {
                if (quantidade <= 0) {
                    alert('Insira uma quantidade valida no campo!')
                }
            }
        }
    }

  
}