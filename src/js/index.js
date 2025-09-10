// Seleciona as setas e os carros
const setaEsquerda = document.querySelector('.seta.e');
const setaDireita = document.querySelector('.seta.d');
const carros = document.querySelectorAll('.carro');

let indiceAtual = 0; // começa no primeiro carro

// Função para atualizar o carro selecionado
function atualizarCarro() {
    carros.forEach((carro, index) => {
        if (index === indiceAtual) {
            carro.classList.add('selecionado');
        } else {
            carro.classList.remove('selecionado');
        }
    });
}

// Evento para avançar
setaDireita.addEventListener('click', () => {
    indiceAtual++;
    if (indiceAtual >= carros.length) indiceAtual = 0; // volta pro primeiro carro
    atualizarCarro();
});

// Evento para voltar
setaEsquerda.addEventListener('click', () => {
    indiceAtual--;
    if (indiceAtual < 0) indiceAtual = carros.length - 1; // vai pro último carro
    atualizarCarro();
});
