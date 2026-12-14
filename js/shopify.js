import { PRODUTOS } from './data.js';

// ============================================================
// FASE 1 (DEMONSTRAÇÃO): dados locais do data.js
// FASE 2 (SHOPIFY): descomente o bloco Shopify e troque as
//                   funções abaixo para chamar a API.
// ============================================================

// --- Configuração Shopify (preencher depois) ---
// const SHOPIFY_DOMAIN = 'sua-loja.myshopify.com';
// const STOREFRONT_TOKEN = 'seu-public-access-token';
// const API_VERSION = '2026-10';

// async function shopifyFetch(query, variables = {}) {
//   const res = await fetch(
//     `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`,
//     {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
//       },
//       body: JSON.stringify({ query, variables }),
//     }
//   );
//   const json = await res.json();
//   if (json.errors) throw new Error(json.errors[0].message);
//   return json.data;
// }

// ---------- API pública usada pelas páginas ----------

export async function getProducts(limit = 24, categoria = null) {
  let lista = PRODUTOS;
  if (categoria) lista = lista.filter(p => p.categoria === categoria);
  return lista.slice(0, limit);
}

export async function getProduct(handle) {
  return PRODUTOS.find(p => p.handle === handle) || null;
}

export async function addToCart(produtoHandle) {
  alert(`Produto "${produtoHandle}" adicionado ao carrinho (demonstração).\n\nNa versão Shopify, aqui o cliente será levado ao checkout.`);
}