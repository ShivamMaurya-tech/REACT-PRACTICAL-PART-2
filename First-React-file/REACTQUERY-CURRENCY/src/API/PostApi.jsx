import axios from "axios";

const api = axios.create({
  baseURL: "https://api.fastforex.io",
  headers: {
    "X-API-Key": "ee4e723a05-b01d683c03-tjgi40",
  },
});

export const FetchData = async (fromcurrency, tocurrency, amount) => {
  const res = await api.get("/convert", {
    params: {
      from: fromcurrency,
      to: tocurrency,
      amount: amount,
    },
  });

  console.log(res.data.result);
  return res.data.result.INR;
};
