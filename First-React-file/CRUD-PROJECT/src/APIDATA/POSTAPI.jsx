import axios from "axios";
const postApi = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/",
});

// Get Method(Read)
export const GetApiData = () => {
  return postApi.get("/posts");
};

// Delete Method

export const Deletepost = (id) => {
  return postApi.delete(`/posts/${id}`);
};

// post method
export const PostApidata = (datas) => {
  return postApi.post("/posts", datas);
};

// put method (updata data)
export const UpdatePutData = (id, datas) => {
  return postApi.put(`/posts/${id}`, datas);
};
