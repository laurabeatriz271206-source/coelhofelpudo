script.js
// Contador da Sacola
let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById('cartCount').textContent = cartCount;
    alert('🌸 Amostra adicionada à sua sacola da feira!');
}

// Submissão do Formulário de Amostra
document.addEventListener('DOMContentLoaded', () => {
    const sampleForm = document.getElementById('sampleForm');
    if (sampleForm) {
        sampleForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('nome').value;
            const responseDiv = document.getElementById('formResponse');
            
            responseDiv.innerHTML = `✨ Prontinho, <strong>${nome}</strong>! Sua amostra do esfoliante Toque Felpudo está reservada. Te esperamos no nosso estande! 🛍️💖`;
            responseDiv.style.marginTop = "15px";
            responseDiv.style.padding = "12px";
            responseDiv.style.backgroundColor = "#E8F5E9";
            responseDiv.style.color = "#2E7D32";
            responseDiv.style.borderRadius = "12px";
            responseDiv.style.fontSize = "0.85rem";
            sampleForm.reset();
        });
    }
});