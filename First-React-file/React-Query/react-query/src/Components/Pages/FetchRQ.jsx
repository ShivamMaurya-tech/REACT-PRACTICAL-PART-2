//*====>USING REACT QUERY *******//<===========================>

// import { getAllPosts } from "../../API/AxiosApi";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  deletefetchData,
  fetchdata,
  updatefetchData,
} from "../../API/AxiosApi";
import { NavLink } from "react-router-dom";
import { useState } from "react";
export const FetchRQ = () => {
  const [pagenumber, setPagenumber] = useState(0);
  // const getpostdata = async () => {
  //   try {
  //     const res = await getAllPosts();
  //     console.log(res.data);
  //     return res.status === 200 ? res.data : [];
  //   } catch (error) {
  //     console.log(error.message);
  //   }
  // };

  // using reactQuery to fetch the data.

  //USEQUERY ==> IT HELPS IN TO CREATE THE DATA .
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts", pagenumber], //usestate
    queryFn: () => fetchdata(pagenumber), //useeffect
    placeholderData: keepPreviousData, //It hides the loading text (feature ) to become good user experience
    // gcTime: 1000,
    // staleTime: 4000, //after 4ms it will be stale(baasi)
    // refetchInterval: 1000, //it runs when window is open.(livedata)
    // refetchIntervalInBackground: true, //It runs even when window is off or on.
  });

  // function to delete ,update,and read ,put,and patch it makes easy with the help of USEMUTATION
  const queryClient = useQueryClient();
  const deletemutation = useMutation({
    mutationFn: (id) => deletefetchData(id),
    onSuccess: (data, id) => {
      console.log(data, id);
      queryClient.setQueryData(["posts", pagenumber], (curelement) => {
        return curelement?.filter((posts) => posts.id != id);
      });
    },
  });
  //  queryClient.setQueryData===>it updates the local cache data

  // TO UPDATE THE DATA USING ("PATCH==>PARTIALLY UPDATES").

  const updatemutation = useMutation({
    mutationFn: (id) => updatefetchData(id),
    onSuccess: (apidata, updateid) => {
      //(data,id)==>data signifies that obtaining the data from AxiosApi.jsx  &&&& id==> id comes from the function you passed in button (updated type button)
      console.log(apidata, updateid);
      queryClient.setQueryData(["posts", pagenumber], (updatedata) => {
        return updatedata?.map((posts) =>
          posts.id == updateid
            ? { ...posts, title: apidata.data.title }
            : posts,
        );
      });
    },
  });
  if (isLoading) return <h1>Loading....</h1>;
  if (isError) return <h1>Error:{error.message || "somethong went wrong"}</h1>;

  return (
    <div className="container-cards">
      <ul>
        {Array.isArray(data) &&
          data.map((curelement) => {
            //Optional chaining (?.) is a programming feature used to safely read nested properties or call functions without crashing. It stops evaluation and returns undefined if an intermediate reference is null or undefined
            // console.log(curelement);
            const { id, title, body } = curelement;
            return (
              <li key={id}>
                <NavLink to={`/rq/${id}`}>
                  <p>{id}</p>
                  <h1>{title}</h1>
                  <p>{body}</p>
                </NavLink>
                <button
                  onClick={() => deletemutation.mutate(id)}
                  className="delete-btn"
                >
                  Delete
                </button>
                <button
                  onClick={() => updatemutation.mutate(id)}
                  className="update-btn"
                >
                  Update
                </button>
              </li>
            );
          })}
      </ul>
      <div className="pagination">
        <button
          onClick={() => setPagenumber((prev) => prev - 3)}
          disabled={pagenumber === 0 ? true : false}
        >
          Prev
        </button>
        <p>{pagenumber / 3 + 1}</p>
        <button onClick={() => setPagenumber((prev) => prev + 3)}>Next</button>
      </div>
    </div>
  );
};

// gcTime:==>gcTime (Garbage Collection Time) is a configuration option in TanStack Query (React Query) that determines how long inactive query data remains in the cache before being completely deleted to free up memory
// staleTime ====> It is known as time which is to be refreshes again after fetching data (baasi data).Default staleTime is 0(zero).
// polling(refetchInterval) ===> It means that data changes with the interval of time likewise (stock value increases continueously).&& , polling is implemented using the refetchInterval option inside the useQuery hook. This configuration forces a query to automatically refetch data on a fixed timer.
// polling(refetchIntervalInBackground)====>[Data fetches continuously even if window shuts down it runs in background]To start polling, pass a millisecond value to refetchInterval. By default, React Query will pause polling if the browser window loses focus
