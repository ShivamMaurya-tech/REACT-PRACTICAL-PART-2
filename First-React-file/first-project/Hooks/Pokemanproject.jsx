import { useEffect, useState } from "react";
import "./pokemanproject.css";

export const PokemanProject = () => {
  const [apidata, setApidata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();

  const api = "https://pokeapi.co/api/v2/pokemon/pikachu";
  // // api fetching using promises

  // const fetchpokeman = () => {
  //   fetch(api)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setApidata(data);
  //       setLoading(false);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //       setLoading(false);
  //       setError(error);
  //     });
  // };

  // USING ASYNC AND AWAIT METHOD TO FETCH THE DATA

  const fetchpokeman = async () => {
    try {
      const res = await fetch(api);
      const data = await res.json();
      setApidata(data);
      setLoading(false);
    } catch {
      console.log(error);
      setLoading(false);
      setError(error);
    }
  };
  useEffect(() => {
    fetchpokeman();
  }, []);

  // promises end=====>>>>>>>>
  console.log(apidata);

  if (loading)
    return (
      <div>
        <h1 className="section-container h1">loading....</h1>
      </div>
    );
  if (error)
    return (
      <div className="">
        <h1>Error:{error.message}</h1>
      </div>
    );

  return (
    <section className="section-container">
      <header>
        <h1>Pokeman Project</h1>
      </header>
      <ul className="card-demo">
        <li className="pokeman-card">
          <h1>{apidata.name}</h1>
          <figure>
            <img src={apidata.sprites.other.dream_world.front_default} alt="" />
            {/* <img src={apidata.sprites.front_default} alt={apidata.name} /> */}
          </figure>

          <div className="grid-three-cols">
            <p className="pokemon-info">
              Height:<span>{apidata.height}</span>
            </p>

            <p className="pokemon-info">
              Weight:<span>{apidata.weight}</span>
            </p>

            <p className="pokemon-info">
              Speed:<span>{apidata.stats[5].base_stat}</span>
            </p>
          </div>
        </li>
      </ul>
    </section>
  );
};
