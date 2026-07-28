server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Banco de dados simulado
const produtos = [
  { id: 1, nome: "Toalhas Faciais Descartáveis", descricao: "O carro-chefe da marca. São toalhas esterilizadas, hipoalergênicas e biodegradáveis, compostas por fibras naturais com toque de algodão e bambu/viscose." },
  { id: 2, nome: "Foco em Higiene e Saúde", descricao: "Desenvolvidas para substituir as toalhas de pano tradicionais que acumulam fungos e bactérias. Recomendadas por dermatologistas." },
  { id: 3, nome: "Multiuso na Rotina", descricao: "Podem ser usadas secas ou umedecidas para secar o rosto, remover maquiagem, retirar máscaras faciais e aplicar produtos de skincare." },
  { id: 4, nome: "Kits e Esfoliantes", descricao: "Oferece opções completas como o Starter Kit Skinly (experiência completa) e toalhas para esfoliação suave da pele." }
];

const leads = [];

// Rotas
app.get('/api/produtos', (req, res) => {
  res.status(200).json(produtos);
});

app.post('/api/contato', (req, res) => {
  const { nome, email } = req.body;

  // Validações no backend
  if (!nome || typeof nome !== 'string' || nome.trim().length < 2) {
    return res.status(400).json({ erro: "Nome inválido. Insira pelo menos 2 caracteres." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ erro: "Endereço de e-mail inválido." });
  }

  // Registra o lead
  const novoLead = { nome: nome.trim(), email: email.trim().toLowerCase(), data: new Date() };
  leads.push(novoLead);
  console.log(`[NOVO LEAD REGISTRADO]: ${novoLead.nome} <${novoLead.email}>`);

  return res.status(201).json({ mensagem: "🎉 Cupom de 10% OFF garantido com sucesso!" });
});

// Tratamento de rotas inexistentes
app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando com sucesso em http://localhost:${PORT}`);
});