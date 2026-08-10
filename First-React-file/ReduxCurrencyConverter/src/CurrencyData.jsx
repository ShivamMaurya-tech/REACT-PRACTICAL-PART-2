import { useState } from "react";
import { CurrencyApi } from "./API/PostApi";

export const CurrencyData = () => {
  const [amount, setAmount] = useState(0); //AMOUNT TO CONVERT
  const [fromcurrency, setFromCurrency] = useState("USD"); //BASE CURRENCY
  const [tocurrency, setToCurrency] = useState("INR"); //TARGET CURRENCY
  const [convertedAmount, setConvertedAmount] = useState(null); //converted value
  const [Loading, setLoading] = useState(false); //loading state
  const [error, setError] = useState(null);
  const handleconvertbutton = async () => {
    setLoading(true);
    setError(error);
    try {
      const res = await CurrencyApi(fromcurrency, tocurrency, amount);
      const result = Number(amount) * res.data.rate;
      setLoading(false);

      setConvertedAmount(result);
      // console.log(data);
    } catch (error) {
      setError("error fetching conversion rate");
      console.log(error);
    }
  };
  return (
    <section className="currency-container">
      <div className="container-data">
        <h1>Currency Converter</h1>
        <hr />
        <div>
          <label htmlFor="currency-amount">
            <span>Amount:</span>
            <input
              type="number"
              id=" currency-amount"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
        </div>
        <div className="currency-selector">
          <div className="From">
            <label>
              <span>From:</span>
              <select
                value={fromcurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="INR">INR</option>
                <option value="GBP">GBP</option>
                <option value="AUD">AUD</option>
              </select>
            </label>
          </div>
          <div className="To">
            <label>
              <span>To:</span>
              <select
                value={tocurrency}
                onChange={(e) => setToCurrency(e.target.value)}
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="AUD">AUD</option>
              </select>
            </label>
          </div>
        </div>
        <button disabled={Loading || amount <= 0} onClick={handleconvertbutton}>
          {Loading ? "Converting..." : "Convert"}
        </button>
        <hr />
        {convertedAmount && (
          <div>
            <h2>
              {amount} {fromcurrency}={convertedAmount.toFixed(2)}
              {tocurrency}
            </h2>
          </div>
        )}
        {error && <p>{error.message}</p>}
      </div>
    </section>
  );
};
