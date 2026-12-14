// ============================================================
// FASE 2: Conectado ao Shopify Storefront API (loja real)
// ============================================================

const SHOPIFY_DOMAIN = 'wsae7s-i1.myshopify.com';
const STOREFRONT_TOKEN = '40a727be5c39240e8eec5794e6dd2ca8';
const API_VERSION = '2026-10';

async function shopifyFetch(query, variables = {}) {
  const res = await fetch(
    `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    }
  );
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

function mapearProduto(node) {
  return {
    handle: node.handle,
    titulo: node.title,
    preco: parseFloat(node.priceRange.minVariantPrice.amount),
    categoria: (node.productType || '').toLowerCase(),
    imagem: node.images?.edges[0]?.node?.url || 'assets/images/placeholder.svg',
    descricao: node.description || '',
    variantId: node.variants?.edges[0]?.node?.id || null,
  };
}

// ---------- API pública usada pelas páginas ----------

export async function getProducts(limit = 24, categoria = null) {
  const data = await shopifyFetch(`
    query Products($first: Int!) {
      products(first: $first) {
        edges {
          node {
            handle
            title
            description
            productType
            priceRange {
              minVariantPrice { amount currencyCode }
            }
            images(first: 1) {
              edges { node { url altText } }
            }
            variants(first: 1) {
              edges { node { id } }
            }
          }
        }
      }
    }
  `, { first: limit });

  let lista = data.products.edges.map(e => mapearProduto(e.node));
  if (categoria) {
    lista = lista.filter(p => p.categoria === categoria);
  }
  return lista;
}

export async function getProduct(handle) {
  const data = await shopifyFetch(`
    query Product($handle: String!) {
      product(handle: $handle) {
        handle
        title
        description
        productType
        priceRange {
          minVariantPrice { amount currencyCode }
        }
        images(first: 5) {
          edges { node { url altText } }
        }
        variants(first: 10) {
          edges { node { id title availableForSale } }
        }
      }
    }
  `, { handle });

  if (!data.product) return null;
  return mapearProduto(data.product);
}

export async function addToCart(variantId) {
  const data = await shopifyFetch(`
    mutation CartCreate($lines: [CartLineInput!]!) {
      cartCreate(input: { lines: $lines }) {
        cart { checkoutUrl }
      }
    }
  `, { lines: [{ merchandiseId: variantId, quantity: 1 }] });

  window.location.href = data.cartCreate.cart.checkoutUrl;
}