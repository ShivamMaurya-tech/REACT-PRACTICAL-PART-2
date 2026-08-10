import axios from "axios";

const API = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

export const Services = () => {
  return API.get(`?s=movie&apikey=${import.meta.env.VITE_SOME_KEY}`);
};
