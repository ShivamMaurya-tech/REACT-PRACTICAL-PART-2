// import axios from "axios";
import { useEffect, useState } from "react";
import { Card } from "./Card1";
import { Services } from "./Services";

export const Movie = () => {
  // const API = `https://www.omdbapi.com/?s=movie&apikey=${import.meta.env.VITE_SOME_KEY}`;
  const [data, setData] = useState([]);

  const getMovies = async () => {
    try {
      const res = await Services();
      // const res = await axios.get(API);

      console.log(res.data.Search);
      setData(res.data.Search || []);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <>
      <h1>Hello Axios uses</h1>

      <ul>
        {data.map((curelement) => {
          return <Card key={curelement.imdbID} Moviedata={curelement} />;
        })}
      </ul>
    </>
  );
};
