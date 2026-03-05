// Seleciona o botão e o corpo do site
const botao = document.getElementById('btnAcao');
const body = document.body;

// Adiciona o evento de clique
botao.addEventListener('click', () => {
    // Muda a cor de fundo para representar o "Clima"
    body.style.transition = "all 0.5s ease";
    
    if (body.style.backgroundColor === "rgb(212, 175, 55)") { // Se estiver dourado
        body.style.backgroundColor = "#f4f1ea"; // Volta ao original
        alert("Voltamos ao foco na Herança e Produção.");
    } else {
        body.style.backgroundColor = "#d4af37"; // Fica dourado/alerta
        alert("Alerta Climático: O lucro imediato pode custar o futuro do campo!");
    }
});