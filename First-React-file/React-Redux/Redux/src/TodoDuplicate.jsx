import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { addTask, deleteTask, fetchtask } from "./Storeduplicate";

export const TodoAppDuplicate = () => {
  const [Task, setTask] = useState("");

  const handlebutton = (e) => {
    console.log(Task);
    e.preventDefault(); //working of preventDefault==>first time when page is refreshes then it prevents.

    dispatch(addTask(Task));
    return setTask("");

    //getting from store.jsx
  };

  // useDispatch ==> it is a function which sends an action.
  const dispatch = useDispatch();

  // Using of useSelector redux features.
  const STATE = useSelector((STORE) => STORE.taskReducer.task);
  //   console.log(STATE);

  //   Delete action
  const handledeletebutton = (id) => {
    return dispatch(deleteTask(id));
  };

  // fetch Task
  const handlefetchTask = () => {
    return dispatch(fetchtask());
  };
  return (
    <div className="Container">
      <h1>Redux Todo App</h1>

      <form className="inputfield " onSubmit={handlebutton}>
        <input
          type="text"
          className="inputbox"
          placeholder="enter the task"
          value={Task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="add-btn"> Add Item</button>
      </form>
      <button onClick={handlefetchTask} className="add-btn">
        Fetch Task
      </button>
      <ul className="list-item">
        {STATE.map((curelement, index) => {
          return (
            <li key={index} className="todo-row">
              <div className="todo-text">
                <span>
                  {index}:{curelement}
                </span>
              </div>
              <button
                className="delete-btn"
                onClick={() => handledeletebutton(index)}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

// useSelector just like useState but the difference is useSelector to store the data of redux meanwhile useState stores react data.
