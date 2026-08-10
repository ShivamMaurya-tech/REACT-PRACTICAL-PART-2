import { createContext, useState, use } from "react";

const ThemeContext = createContext();
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");

  const handletogglebutton = () => {
    return setTheme((prevtheme) => (prevtheme === "dark" ? "light" : "dark"));
  };
  return (
    <ThemeContext.Provider value={{ theme, handletogglebutton }}>
      {children}
    </ThemeContext.Provider>
  );
};

// creating a component
export const DarkLight = () => {
  const { theme, handletogglebutton } = use(ThemeContext);
  return (
    <div
      className={` p-120 h-lvh flex-col  justify-items-center ${theme === "dark" ? "bg-gray-800" : "bg-white"}`}
    >
      <h1
        className={` my-4 text-xl ${theme === "light" ? "text-gray-800" : "text-white"}`}
      >
        Dark light mode website
      </h1>
      <p
        className={` my-4 text-xl ${theme === "light" ? "text-gray-800" : "text-white"}`}
      >
        Hello!My react v19 Fans
      </p>
      <button
        onClick={handletogglebutton}
        className="bg-blue-500 hover:bg-blue-600 text-white rounded-md mt-4 p-4"
      >
        {theme === "dark" ? "Switch to Light Mode" : "Switch to dark mode"}
      </button>
    </div>
  );
};
