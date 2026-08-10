import { useEffect, useState } from "react";
import { PostApidata, UpdatePutData } from "./POSTAPI";
import "./Form.css";
export const Form = ({ data, setData, editpost, setEditpost }) => {
  const [addData, setaddData] = useState({ title: "", body: "" });

  let isempty = Object.keys(editpost).length === 0;

  // get updated (edit) data and add into input field
  useEffect(() => {
    editpost &&
      setaddData({
        title: editpost.title || "",
        body: editpost.body || "",
      });
  }, [editpost]);

  const handleinputchange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setaddData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  // form submission
  const handleformsubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if (action === "Add") {
      AddPostData();
    } else if (action === "Edit") {
      editpostdata();
    }
  };

  // editpostdata

  const editpostdata = async () => {
    try {
      const res = await UpdatePutData(editpost.id, addData);
      console.log(res);
      console.log(res.data);
      if (res.status === 200) {
        setData((prev) => {
          return prev.map((curelement) => {
            return curelement.id === editpost.id ? res.data : curelement;
          });
        });

        // Optional: Clear edit mode
        setEditpost({});
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // adding post data
  const AddPostData = async () => {
    try {
      const res = await PostApidata(addData);
      console.log(res);

      if (res.status === 201 || res.status === 200) {
        // setData((prev) => [...prev, res.data]);
        setData([...data, res.data]);
        // Clear the form
        setaddData({
          title: "",
          body: "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form onSubmit={handleformsubmit}>
        <div>
          <label htmlFor="title"></label>
          <input
            type="text"
            name="title"
            autoComplete="off"
            id="title"
            placeholder="Add Title"
            value={addData.title}
            onChange={handleinputchange}
          />
        </div>
        <div>
          <input
            type="text"
            name="body"
            autoComplete="off"
            id="title"
            placeholder="Add Body"
            value={addData.body}
            onChange={handleinputchange}
          />
        </div>
        <button type="submit" value={isempty ? "Add" : "Edit"}>
          {isempty ? "Add" : "Edit"}
        </button>
      </form>
    </>
  );
};
