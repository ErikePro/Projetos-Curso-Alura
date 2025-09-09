function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');;
    
    if (imagem.classList.contains('dashboard__item__img--rented') && prompt('Tem certeza que quer devolver esse jogo? S/N') == 'S') {
        imagem.classList.remove('dashboard__item__img--rented');
        botao.classList.remove('dashboard__item__button--return');
        botao.textContent = 'Alugar'
    } else {
        if (imagem.classList.contains('dashboard__item__img') && prompt('Tem certeza que quer alugar esse jogo? S/N') == 'S') {
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
        }
    }
}