import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <header className="container">
      <div className="header-content">
        <NavLink to="/home">Shivam Maurya ReactQuery</NavLink>
        <ul>
          <li>
            <NavLink to="/home">Home</NavLink>
          </li>
          <li>
            <NavLink to="/trad">FetchOld</NavLink>
          </li>
          <li>
            <NavLink to="/rq">FetchRQ</NavLink>
          </li>
          <li>
            <NavLink to="/infinite">InfiniteScroll</NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
};
