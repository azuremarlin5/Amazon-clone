import { orderSummary } from "./checkout/order-summary.js";
import { renderToPaymentSummary } from "./checkout/payment-summary.js";
// import '../data/cart-class.js'
// import '../data/backend-practice.js'
import { loadProduct } from "../data/products.js";

loadProduct(() => {
  orderSummary();
  renderToPaymentSummary();
});
