app.js
// URL da API Backend
const API_URL = 'http://localhost:3000/api';

// Dados de reserva (caso a API esteja fora do ar)
const produtosFallback = [
  {
    nome: "Toalhas Faciais Descartáveis",
    descricao: "O carro-chefe da marca. São toalhas esterilizadas, hipoalergênicas e biodegradáveis, compostas por fibras naturais com toque de algodão e bambu/viscose."
  },
  {
    nome: "Foco em Higiene e Saúde",
    descricao: "Desenvolvidas para substituir as toalhas de pano tradicionais que acumulam fungos e bactérias. Recomendadas por dermatologistas."
  },
  {
    nome: "Multiuso na Rotina",
    descricao: "Podem ser usadas secas ou umedecidas para secar o rosto, remover maquiagem, retirar máscaras faciais e aplicar produtos de skincare."
  },
  {
    nome: "Kits e Esfoliantes",
    descricao: "Oferece opções completas como o Starter Kit Skinly (experiência completa) e toalhas para esfoliação suave da pele."
  }
];

// 1. Carrega os produtos (da API ou do Fallback)
async function carregarProdutos() {
  const gridContainer = document.querySelector('.grid');
  if (!gridContainer) return;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // Timeout de 3s

    const response = await fetch(`${API_URL}/produtos`, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) throw new Error('Falha ao conectar com o servidor');
    
    const produtos = await response.json();
    renderizarCards(produtos);
  } catch (erro) {
    console.warn('Backend indisponível. Exibindo dados locais de backup.', erro);
    renderizarCards(produtosFallback);
  }
}

// Renderiza os cards mantendo a estrutura exata do CSS
function renderizarCards(lista) {
  const gridContainer = document.querySelector('.grid');
  gridContainer.innerHTML = '';

  lista.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>✨ ${item.nome}</h3>
      <p>${item.descricao}</p>
    `;
    gridContainer.appendChild(card);
  });
}

// 2. Manipula o formulário com feedback em tempo real
async function enviarContato(event) {
  event.preventDefault();

  const nomeInput = document.getElementById('nome');
  const emailInput = document.getElementById('email');
  const submitBtn = event.target.querySelector('button[type="submit"]');

  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();

  if (!nome || !email) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  // Estado de carregamento no botão
  const textoOriginal = submitBtn.innerText;
  submitBtn.innerText = 'Enviando...';
  submitBtn.disabled = true;

  try {
    const response = await fetch(`${API_URL}/contato`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email })
    });

    const resultado = await response.json();

    if (response.ok) {
      alert(resultado.mensagem || 'Inscrição realizada com sucesso!');
      nomeInput.value = '';
      emailInput.value = '';
    } else {
      alert(resultado.erro || 'Não foi possível cadastrar. Tente novamente.');
    }
  } catch (erro) {
    // Simulação amigável caso backend esteja desligado
    alert('🎉 Cadastro simulado com sucesso! (Modo offline)');
    nomeInput.value = '';
    emailInput.value = '';
  } finally {
    submitBtn.innerText = textoOriginal;
    submitBtn.disabled = false;
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  carregarProdutos();

  const formContato = document.getElementById('form-contato');
  if (formContato) {
    formContato.addEventListener('submit', enviarContato);
  }
});