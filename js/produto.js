import { getProduct, addToCart } from './shopify.js';

const params = new URLSearchParams(location.search);
const handle = params.get('handle');
const container = document.getElementById('product-page');

if (!handle) {
  container.innerHTML = '<p class="loading">Produto não encontrado.</p>';
} else {
  getProduct(handle).then(product => {
    if (!product) {
      container.innerHTML = '<p class="loading">Produto não encontrado.</p>';
      return;
    }
    container.innerHTML = `
      <div class="product-detail">
        <div class="product-gallery">
          <img src="${product.imagem}" alt="${product.titulo}">
        </div>
        <div class="product-info">
          <h1>${product.titulo}</h1>
          <p class="price">R$ ${product.preco.toFixed(2).replace('.', ',')}</p>
          <p class="description">${product.descricao}</p>
          <button id="buy-btn" class="btn-buy">Comprar</button>
        </div>
      </div>
    `;
    document.getElementById('buy-btn').addEventListener('click', () => {
      addToCart(product.variantId);
    });
  }).catch(err => {
    container.innerHTML = `<p class="loading">Erro: ${err.message}</p>`;
  });
}