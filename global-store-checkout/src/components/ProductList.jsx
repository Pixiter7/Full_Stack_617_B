import { useCurrency } from "../context/CurrencyContext";

function ProductList() {
  const { formatPrice } = useCurrency();

  return (
    <section className="card">
      <h2>Product Catalog</h2>

      <div className="product">
        <div>
          <h3>Wireless Headphones</h3>
          <p>Premium wireless headphones</p>
        </div>

        <strong>{formatPrice(100)}</strong>
      </div>
    </section>
  );
}

export default ProductList;