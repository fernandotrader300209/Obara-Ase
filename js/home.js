import { getProducts } from './shopify.js';
import { CATEGORIAS } from './data.js';

// Renderiza categorias
const catGrid = document.getElementById('categoria-grid');
catGrid.innerHTML = CATEGORIAS.map(c => `
  <a href="produtos.html?cat=${c.slug}" class="categoria-card">${c.nome}</a>
`).join('');

// Renderiza destaques
const grid = document.getElementById('product-grid');
getProducts(6).then(products => {
  grid.innerHTML = products.map(p => `
    <a class="product-card" href="produto.html?handle=${p.handle}">
      <img src="${p.imagem}" alt="${p.titulo}">
      <h3>${p.titulo}</h3>
      <p class="price">R$ ${p.preco.toFixed(2).replace('.', ',')}</p>
    </a>
  `).join('');
}).catch(err => {
  grid.innerHTML = `<p class="loading">Erro ao carregar produtos: ${err.message}</p>`;
});