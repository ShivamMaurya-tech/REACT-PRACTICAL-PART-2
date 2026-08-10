import { useState } from "react";
import { FetchData } from "./API/PostApi";
import { useQuery } from "@tanstack/react-query";

const App = () => {
  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  console.log(amount);

  const {
    data: convertedAmount,
    isLoading,
    refetch,
    error,
  } = useQuery({
    queryKey: ["currency"],
    queryFn: () => FetchData(fromCurrency, toCurrency, amount),
    enabled: false,
  });

  const handleconvertbutton = () => {
    if (amount > 0) {
      refetch();
    }
  };
  return (
    <section className="currency-converter">
      <div className="currency-div">
        <h1>Currency-Converter</h1>
        <hr />
        <div>
          <label htmlFor="">
            <span>Amount:</span>
            <input
              type="number"
              placeholder="Enter the Number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label htmlFor="">
            <span>From:</span>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {["USD", "EUR", "AUD", "INR", "GBP"].map((currency) => {
                return (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                );
              })}
            </select>
          </label>
        </div>
        <div>
          <label>
            <span>To:</span>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {["INR", "EUR", "AUD", "USD", "GBP"].map((currency) => {
                return (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                );
              })}
            </select>
          </label>
        </div>
        <button
          disabled={amount <= 0 || isLoading}
          onClick={handleconvertbutton}
        >
          {isLoading ? "Converting..." : "Convert"}{" "}
        </button>
        <hr />
        {convertedAmount && (
          <div>
            <h1>
              {amount}
              {fromCurrency}={convertedAmount.toFixed(2)}
              {toCurrency}
            </h1>
          </div>
        )}

        {error && <p>{error.message}</p>}
      </div>
    </section>
  );
};
export default App;
