import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
export const NavBar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const handlebuttontoggle = () => {
    setShowMenu(!showMenu);
  };
  return (
    <header>
      <div className="container">
        <div className="grid grid-navbar">
          <div className="logo">
            <h1>Shivam Maurya</h1>
          </div>

          <nav className={showMenu ? "menu-mobile" : "menu-web"}>
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </nav>
          <div className="ham-menu">
            <button onClick={handlebuttontoggle}>
              <GiHamburgerMenu />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
