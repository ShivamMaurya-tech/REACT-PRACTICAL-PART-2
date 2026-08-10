export const GetAPIData = async () => {
  try {
    const API = `https://www.omdbapi.com/?s=movie&apikey=${import.meta.env.VITE_SOME_KEY}`;

    const response = await fetch(API);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
