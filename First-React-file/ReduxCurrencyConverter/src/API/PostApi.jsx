// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://v6.exchangerate-api.com/v6/ee4e723a05-b01d683c03-tjgi40",
// });

// export const CurrencyApi = (fromcurrency, tocurrency, amount) => {
//   return api.get(`/pair/${fromcurrency}/${tocurrency}/${amount}`);
// };

import axios from "axios";

const api = axios.create({
  baseURL: "https://api.frankfurter.dev/v2",
});

export const CurrencyApi = (fromcurrency, tocurrency, amount) => {
  return api.get(`/rate/${fromcurrency}/${tocurrency}/${amount}`);
};
