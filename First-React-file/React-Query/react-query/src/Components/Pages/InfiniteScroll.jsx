import { useInfiniteQuery } from "@tanstack/react-query";
import { ScrollingData } from "../../API/AxiosApi";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
export const InfiniteScroll = () => {
  const { data, hasNextPage, fetchNextPage, status, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["boka"],
      queryFn: ScrollingData,

      getNextPageParam: (lastpage, allpages) => {
        console.log("lastpage", lastpage, allpages);
        return lastpage.length === 10 ? allpages.length + 1 : undefined;
      },
    });
  console.log(data);

  // use react-interaction-onserver for scrolling
  const { ref, inView } = useInView({
    threshold: 1, //it values only 1 and 0 it tells that you reached at the point where one image or object is being seeing.
  });

  //   function for scroll page
  // const handleScroll = () => {
  //   const bottom =
  //     window.innerHeight + window.scrollY >=
  //     document.documentElement.scrollHeight - 1;
  //   if (bottom && hasNextPage) {
  //     fetchNextPage();
  //   }
  // };

  useEffect(() => {
    // window.addEventListener("scroll", handleScroll);
    // return () => window.removeEventListener("scroll", handleScroll);
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage, hasNextPage]);

  if (status === "loading") return <h1>Loading Data...</h1>;
  if (status == "error") return <div>error fetching data</div>;
  return (
    <div>
      <h1>Infinite Scrolling with react Query v5</h1>
      {data?.pages?.map((page, index) => (
        <ul key={index}>
          {page?.map((user) => (
            <li
              key={user.id}
              style={{ padding: "10px", border: "2px solid black" }}
            >
              <p>{user.login}</p>
              <img
                src={user.avatar_url}
                alt={user.login}
                width={50}
                height={50}
              />
            </li>
          ))}
        </ul>
      ))}
      <div ref={ref}>
        {isFetchingNextPage && <div>Data is loading Now</div>}
      </div>
    </div>
  );
};
