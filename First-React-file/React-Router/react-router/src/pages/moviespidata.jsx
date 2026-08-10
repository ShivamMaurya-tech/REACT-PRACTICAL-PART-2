export const GetMoviesApiData = async ({ params }) => {
  const ID = params.MovieID;
  console.log(ID);

  try {
    const API = `https://www.omdbapi.com/?i=${ID}&apikey=${import.meta.env.VITE_SOME_KEY}`;

    const response = await fetch(API);
    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
  }
};
