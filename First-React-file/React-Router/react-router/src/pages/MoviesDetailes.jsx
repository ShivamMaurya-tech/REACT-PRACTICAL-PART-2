import { useLoaderData, useParams } from "react-router-dom";

export const MovieDetails = () => {
  const parameters = useParams();
  // console.log(parameters);
  const moviesdata = useLoaderData();
  console.log(moviesdata);
  const { Title, Poster, Year } = moviesdata;

  return (
    <>
      <h1>Hello Movies Details == MovieID: {parameters.MovieID}</h1>
      <div className="movie-description">
        <div className="card">
          <li>
            <h1 className="movie-title">MovieCard</h1>
            <h2 className="movie-name">{Title}</h2>
            <figure className="movie-figure">
              <img src={Poster} alt={Title} className="movie-image" />
            </figure>

            <p className="movie-year">{Year}</p>
            <button>Watch Now</button>
          </li>
        </div>
      </div>
    </>
  );
};
