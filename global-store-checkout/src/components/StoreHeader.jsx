import { useCurrency } from "../context/CurrencyContext";

function StoreHeader() {
  const { currency, changeCurrency } = useCurrency();

  const currencies = ["USD", "EUR", "GBP", "JPY", "INR"];

  return (
    <header className="store-header">
      <div>
        <h1>Global Store</h1>
        <p>Currency Conversion & Formatting</p>
      </div>

      <div className="currency-selector">
        {currencies.map((currencyCode) => (
          <button
            key={currencyCode}
            onClick={() => changeCurrency(currencyCode)}
            className={currency === currencyCode ? "active" : ""}
          >
            {currencyCode}
          </button>
        ))}
      </div>
    </header>
  );
}

export default StoreHeader;