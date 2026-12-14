import { getProducts } from './shopify.js';
import { CATEGORIAS } from './data.js';

const params = new URLSearchParams(location.search);
let categoriaAtual = params.get('cat') || null;

const titulo = document.getElementById('titulo-categoria');
const filtros = document.getElementById('filtros');
const grid = document.getElementById('product-grid');

function renderFiltros() {
  const todos = [{ slug: null, nome: 'Todos' }, ...CATEGORIAS];
  filtros.innerHTML = todos.map(c => `
    <button class="filtro-btn ${c.slug === categoriaAtual ? 'ativo' : ''}"
            data-cat="${c.slug ?? ''}">${c.nome}</button>
  `).join('');

  filtros.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      categoriaAtual = btn.dataset.cat || null;
      atualizarTitulo();
      renderFiltros();
      carregarProdutos();
    });
  });
}

function atualizarTitulo() {
  if (!categoriaAtual) {
    titulo.textContent = 'Todos os produtos';
  } else {
    const c = CATEGORIAS.find(x => x.slug === categoriaAtual);
    titulo.textContent = c ? c.nome : 'Produtos';
  }
}

async function carregarProdutos() {
  grid.innerHTML = '<div class="loading">Carregando produtos...</div>';
  const products = await getProducts(24, categoriaAtual);
  if (!products.length) {
    grid.innerHTML = '<p class="loading">Nenhum produto nesta categoria.</p>';
    return;
  }
  grid.innerHTML = products.map(p => `
    <a class="product-card" href="produto.html?handle=${p.handle}">
      <img src="${p.imagem}" alt="${p.titulo}">
      <h3>${p.titulo}</h3>
      <p class="price">R$ ${p.preco.toFixed(2).replace('.', ',')}</p>
    </a>
  `).join('');
}

atualizarTitulo();
renderFiltros();
carregarProdutos();