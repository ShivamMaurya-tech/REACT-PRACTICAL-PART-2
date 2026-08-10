import { useEffect } from "react";
import { GetApiData } from "./APIDATA/POSTAPI";
import { useState } from "react";
import { StoreApiData } from "./APIDATA/StoreApiData";
import { Form } from "./APIDATA/FORM";

export const App = () => {
  const [data, setData] = useState([]);
  const [editpost, setEditpost] = useState({});

  // function to get post
  const getpostdata = async () => {
    try {
      const res = await GetApiData();
      // console.log(res.data);
      setData(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  // function to delete

  const handledeletebutton = (id) => {
    const newupdatedposts = data.filter((curelement) => {
      return curelement.id != id;
    });
    console.log(newupdatedposts);
    setData(newupdatedposts);
  };

  // function to edit post
  const handleeditbutton = (curelement) => {
    setEditpost(curelement);
  };

  useEffect(() => {
    getpostdata();
  }, []);
  return (
    <>
      <section className="Inputfield">
        <Form
          data={data}
          setData={setData}
          editpost={editpost}
          setEditpost={setEditpost}
        ></Form>
      </section>
      <ul>
        {data.map((curelement) => {
          return (
            <StoreApiData
              key={curelement.id}
              Storedata={curelement}
              onDelete={handledeletebutton}
              onEdit={handleeditbutton}
            />
          );
        })}
      </ul>
    </>
  );
};
