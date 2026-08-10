// import { NavLink } from "react-router-dom";
// import "./Card.css";

export const Card = ({ Moviedata }) => {
  const { Title, Poster, Year } = Moviedata;

  return (
    <div className="movie-description">
      <div className="card">
        <li>
          <h1 className="movie-title">MovieCard</h1>
          <h2 className="movie-name">{Title}</h2>
          <figure className="movie-figure">
            <img src={Poster} alt={Title} className="movie-image" />
          </figure>

          <p className="movie-year">{Year}</p>
          {/* <NavLink to={`/movie/${imdbID}`} className="text-center"> */}
          <button>Watch Now</button>
          {/* </NavLink> */}
        </li>
      </div>
    </div>
  );
};
