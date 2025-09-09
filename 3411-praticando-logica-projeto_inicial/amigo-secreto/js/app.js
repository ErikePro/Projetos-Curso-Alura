let listaAmigosArray = [];
let numerosSorteados = [];

function adicionar() {
    if (document.getElementById('nome-amigo').value == ' ' || document.getElementById('nome-amigo').value == '') {
        alert('Insira um nome valido no campo de digitação!')
        document.getElementById('nome-amigo').value = '';

    } else {
        let nomeAmigo = document.getElementById('nome-amigo');
        let listaAmigos = document.getElementById('lista-amigos');
        if(listaAmigos.textContent.includes(nomeAmigo.value)) {
            alert('Este nome ja esta incluso na lista!')
        } else {
        if (listaAmigos.textContent == '') {
            listaAmigos.textContent = listaAmigos.textContent + nomeAmigo.value;
            listaAmigosArray.push(nomeAmigo.value);
        } else {
            listaAmigos.textContent = listaAmigos.textContent + ', ' + nomeAmigo.value;
            listaAmigosArray.push(nomeAmigo.value);
        }
        document.getElementById('nome-amigo').value = '';
    }
    }

}

function sortear() {
    let listaSorteio = document.getElementById('lista-sorteio');
    let contador = 0;
    let sorteador = parseInt(Math.random() * listaAmigosArray.length);
    listaSorteio.textContent = ''

        if (listaAmigosArray.length >= 4) {
            while (contador < listaAmigosArray.length) {
                if (listaSorteio.textContent == '') {
                    sorteador = parseInt(Math.random() * listaAmigosArray.length);
                    while (numerosSorteados.includes(sorteador)) {
                        sorteador = parseInt(Math.random() * listaAmigosArray.length);
                    }
                    listaSorteio.textContent = listaSorteio.textContent + listaAmigosArray[sorteador];
                    numerosSorteados.push(sorteador);
                    contador++;

                } else {
                    sorteador = parseInt(Math.random() * listaAmigosArray.length);
                    alert(`sorteador igual a ${sorteador}`);
                    while (numerosSorteados.includes(sorteador)) {
                        sorteador = parseInt(Math.random() * listaAmigosArray.length);
                    }
                    listaSorteio.textContent = listaSorteio.textContent + ' --> ' + listaAmigosArray[sorteador];
                    alert(`listaAmigosArray igual a ${listaAmigosArray}`);
                    alert(`listasorteio igual a ${listaSorteio.textContent}`)
                    numerosSorteados.push(sorteador);
                    alert(`numerosSorteados igual a ${numerosSorteados}`);
                    contador++;
                }
            }
            numerosSorteados = []
        } else {
            alert('Insira ao menos 4 amigos na lista!');
        }
    }


function reiniciar() {
    document.getElementById('lista-sorteio').innerHTML = '';
    contador = 0;
    listaAmigosArray = [];
    numerosSorteados = [];
    document.getElementById('lista-amigos').innerHTML = '';
}