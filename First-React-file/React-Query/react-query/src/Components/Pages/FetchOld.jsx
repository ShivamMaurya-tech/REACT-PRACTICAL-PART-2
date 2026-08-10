///********** USING TRADITIONAL METHOD **********///

import { useEffect, useState } from "react";
import { getAllPosts } from "../../API/AxiosApi";

export const FetchOld = () => {
  const [posts, setPosts] = useState([]);

  const getpostdata = async () => {
    try {
      const res = await getAllPosts();
      console.log(res.data);
      setPosts(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getpostdata();
  }, []);

  return (
    <div className="container-cards">
      <ul>
        {posts?.map((curelement) => {
          console.log(curelement);
          return (
            <li key={curelement.id}>
              <h1>{curelement.title}</h1>
              <p>{curelement.body}</p>
            </li>
          );
        })}
      </ul>
      <h1>FetchOld Page</h1>
    </div>
  );
};
