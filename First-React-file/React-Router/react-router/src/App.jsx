import { AppLayout } from "./layout/AppLayout";
import { About } from "./pages/About";
import { Home } from "./pages/Home";
import { Movie } from "./pages/Movie";
import { Services } from "./pages/Services";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Error } from "./pages/Error";
import { GetAPIData } from "./pages/GetAPIData";
import { MovieDetails } from "./pages/MoviesDetailes";
import { GetMoviesApiData } from "./pages/moviespidata";
import { Contact, ContactFormAction } from "./pages/ContactFormAction";
export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <Error />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },

        {
          path: "contact",
          element: <Contact />,
          action: ContactFormAction,
        },

        {
          path: "movie",
          element: <Movie />,
          loader: GetAPIData,
        },

        {
          path: "movie/:MovieID",
          element: <MovieDetails />,
          loader: GetMoviesApiData,
        },
        {
          path: "services",
          element: <Services />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
};
