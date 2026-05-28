/**
 * AGRO SUSTENTÁVEL - Scripts de Interatividade
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Efeito de Revelação ao rolar a página (Scroll Reveal)
    // Utiliza a API IntersectionObserver para melhor performance do navegador.
    const observerOptions = {
        root: null, // utiliza a viewport do navegador
        threshold: 0.15 // o gatilho dispara quando 15% do elemento está visível
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                // Opcional: desativar a observação após revelar o elemento
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleciona e observa todos os elementos que devem surgir com animação
    const hiddenElements = document.querySelectorAll('.hidden-element');
    hiddenElements.forEach((element) => observer.observe(element));


    // 2. Destaque Visual Ativo no Menu de Navegação
    const menuLinks = document.querySelectorAll('nav a');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Limpa o destaque de todos os links do menu
            menuLinks.forEach(l => l.style.color = '#fff');
            // Aplica a cor verde de destaque apenas no link que foi clicado
            link.style.color = '#52b788';
        });
    });

});
