// Scroll suave para seções
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Botão Hero Scroll
document.getElementById('exploreBtn').addEventListener('click', () => {
    document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
});

// Efeito de alerta ou mensagem ao carregar a página
window.addEventListener('load', () => {
    console.log("Bem-vindo ao Agrinho 2026! 🚜🌱");
});
