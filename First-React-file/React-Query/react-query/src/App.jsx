import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MainLayout } from "./Components/Layout/MainLayout";
import { FetchOld } from "./Components/Pages/FetchOld";
import { Home } from "./Components/Pages/Home";
import { FetchRQ } from "./Components/Pages/FetchRQ";
import { FetchRQIndData } from "./Components/Pages/fetchRQData";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { InfiniteScroll } from "./Components/Pages/InfiniteScroll";
const App = () => {
  const queryClient = new QueryClient();
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "/home",
          element: <Home />,
        },
        {
          path: "/trad",
          element: <FetchOld />,
        },
        {
          path: "/rq",
          element: <FetchRQ />,
        },
        {
          path: "/rq/:id",
          element: <FetchRQIndData />,
        },
        {
          path: "/infinite",
          element: <InfiniteScroll />,
        },
      ],
    },
  ]);
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};
export default App;

// QueryClient ===> It helps in fetching ,mutations and pagination asynchronous data managing for the user.
// Tanstack Query==> It also knowns as React Query .
// It helps in pagination and works as
// (useState(changes the value and handles it) ,
//  useEffect(when data to be refreshes),
// ContextApi(share state globally across your component tree without passing props down manually through every level.))
