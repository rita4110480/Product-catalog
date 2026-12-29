import { getProducts } from './js/products-api.js';
import { renderProducts } from './js/render-products.js';
import'./js/filter-products.js';
import './js/product-modal.js';
import './js/order-modal.js';

getProducts().then(products => {
    renderProducts(products);
});



