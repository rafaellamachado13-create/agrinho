// Array com dados reais do Agronegócio no Paraná
const fatosAgro = [
    "O Paraná é o maior produtor de carne de frango do Brasil, exportando para mais de 150 países.",
    "Cascavel, no oeste do estado, sedia o Show Rural Coopavel, uma das maiores feiras de tecnologia agrícola do mundo.",
    "O porto de Paranaguá é o principal canal de escoamento da safra de grãos do estado e do Centro-Oeste.",
    "O Paraná responde por cerca de 15% a 20% de toda a produção de grãos do país, mesmo ocupando apenas 2,3% do território nacional.",
    "A região de Toledo é um dos maiores polos de piscicultura e suinocultura do Brasil."
];

// Elementos da Seção Interativa
const btnFato = document.getElementById('btn-fato');
const textoFato = document.getElementById('texto-fato');

// Evento de clique para mudar o fato exibido
btnFato.addEventListener('click', () => {
    // Sorteia um índice do array
    const indiceAleatorio = Math.floor(Math.random() * fatosAgro.length);
    // Atualiza o texto na tela
    textoFato.textContent = fatosAgro[indiceAleatorio];
});

// Evento de envio do formul
