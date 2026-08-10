import { Card } from "../UI/card";
import { useLoaderData } from "react-router-dom";

export const Movie = () => {
  const moviesdata = useLoaderData();
  console.log(moviesdata);

  return (
    <>
      <h1>hello Movie</h1>
      <ul>
        {moviesdata.Search.map((curelement) => {
          return <Card key={curelement.imdbID} curmovie={curelement} />;
        })}
      </ul>
    </>
  );
};
