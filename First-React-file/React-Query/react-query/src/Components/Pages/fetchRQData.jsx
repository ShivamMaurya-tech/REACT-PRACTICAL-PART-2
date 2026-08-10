import { useQuery } from "@tanstack/react-query";
import { FetchRQIndDATA } from "../../API/AxiosApi";
import { NavLink, useParams } from "react-router-dom";

export const FetchRQIndData = ({ params }) => {
  const { id } = useParams(params);

  console.log(id);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"], //usestate
    queryFn: () => FetchRQIndDATA(id), //useeffect
  });
  if (isLoading) return <h1>Loading....</h1>;
  if (isError) return <h1>Error:{error.message || "something went wrong"}</h1>;

  console.log("Data:", data);
  console.log("Is Array:", Array.isArray(data));
  const { title, body } = data;
  return (
    <div>
      <ul className="section-accordian">
        <li>
          <h1>{id}</h1>
          <h1>{title}</h1>
          <p>{body}</p>
        </li>
      </ul>
      <div className="back-btn">
        <NavLink to="/rq">
          <button>go Back</button>
        </NavLink>
      </div>
    </div>
  );
};
