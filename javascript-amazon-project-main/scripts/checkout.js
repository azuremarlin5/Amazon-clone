import { orderSummary } from "./checkout/order-summary.js";
import { renderToPaymentSummary } from "./checkout/payment-summary.js";
// import '../data/cart-class.js'
// import '../data/backend-practice.js'
import { loadProduct, loadProductFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

async function loadPage() {
  await loadProductFetch();

  await new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  });

  orderSummary();
  renderToPaymentSummary();
}

loadPage();

/*
Promise.all([
  loadProductFetch(),

 new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  }),
]).then(() => {
  orderSummary();
  renderToPaymentSummary();
});
*/
/*
new Promise((resolve) => {
  loadProduct(() => {
    resolve();
  });
})
  .then(() => {
    return new Promise((resolve) => {
      loadCart(() => {
        resolve();
      });
    });
  })
  .then(() => {
    orderSummary();
    renderToPaymentSummary();
  });
  */

/*
loadProduct(() => {
  orderSummary();
  renderToPaymentSummary();
});
*/
