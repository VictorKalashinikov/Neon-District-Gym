
const containerCards = document.querySelector('.container-cards');
const btnPrev = document.querySelector('#prev');
const btnNext = document.querySelector('#next');

const cards = document.querySelectorAll('.container-cards .card');

function atualizarSetas() {
    const limite = containerCards.scrollWidth - containerCards.clientWidth;

    btnPrev.disabled = containerCards.scrollLeft <= 2;
    btnNext.disabled = containerCards.scrollLeft >= limite - 2;
}

function moverCarrossel(direcao) {
    const primeiroCard = cards[0];

    if (!primeiroCard) return;

    const estilo = getComputedStyle(containerCards);
    const gap = parseFloat(estilo.columnGap) || 0;

    const larguraCard = primeiroCard.offsetWidth + gap;

    containerCards.scrollBy({
        left: larguraCard * direcao,
        behavior: 'smooth'
    });
}

btnPrev.addEventListener('click', () => {
    moverCarrossel(-1);
});

btnNext.addEventListener('click', () => {
    moverCarrossel(1);
});

// Atualiza as setas durante a rolagem
containerCards.addEventListener('scroll', atualizarSetas);

// Atualiza quando a janela muda de tamanho
window.addEventListener('resize', atualizarSetas);

// Estado inicial
atualizarSetas();
