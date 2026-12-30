const productGrid = document.querySelector('#product-grid');
const year = document.querySelector('#year');

function renderProducts(products) {
  productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <div class="product-art" style="--art-bg: ${product.color}" aria-label="${product.name} placeholder artwork" role="img">
        <span aria-hidden="true">${product.mark}</span>
      </div>
      <div class="product-meta">
        <div>
          <p>${product.name}</p>
          <p class="product-type">${product.type}</p>
        </div>
        <p class="product-price">$${product.price}</p>
      </div>
    </article>
  `).join('');
}

renderProducts(window.PRODUCTS);
year.textContent = new Date().getFullYear();
