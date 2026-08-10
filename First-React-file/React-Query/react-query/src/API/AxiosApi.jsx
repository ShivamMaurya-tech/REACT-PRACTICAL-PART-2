import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getAllPosts = () => {
  return api.get("/posts");
};
export const fetchdata = async (pagenumber) => {
  try {
    const res = await api.get(`/posts?_start=${pagenumber}&_limit=3`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error);
  }
};

export const FetchRQIndDATA = async (id) => {
  try {
    const res = await api.get(`posts/${id}`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error.message);
  }
};

//delete data
export const deletefetchData = (id) => {
  return api.delete(`/posts/${id}`);
};

//upatedata
export const updatefetchData = (id) => {
  return api.patch(`/posts/${id}`, { title: "I have Updated" });
};

// Scrolling Data Api
export const ScrollingData = async ({ pageParam = 1 }) => {
  try {
    const res = await axios.get(
      `https://api.github.com/users?per_page=10&page=${pageParam}`,
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
