import { useCurrency } from "../context/CurrencyContext";

function CheckoutCart() {
  const { formatPrice } = useCurrency();

  return (
    <section className="card">
      <h2>Checkout Cart</h2>

      <div className="cart-row">
        <span>Subtotal</span>
        <strong>{formatPrice(150)}</strong>
      </div>

      <div className="cart-row total">
        <span>Total</span>
        <strong>{formatPrice(150)}</strong>
      </div>
    </section>
  );
}

export default CheckoutCart;