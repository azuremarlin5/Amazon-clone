import {orderSummary} from '../scripts/checkout/order-summary.js';

describe('test suite : renderOrderSummary', () => {
  It('displays the cart', () => {
    document.querySelector('.js-test-container').innerHTML = `
    <div class='js-order-summary'></div>
    `
  }) 
} )