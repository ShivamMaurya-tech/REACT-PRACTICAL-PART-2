import { useState } from "react";
import ReactMemoCount from "./ReactMemoCount";

export const ReactMemo = () => {
  const [count, setCount] = useState(0);

  const handlebutton = () => {
    setCount(count + 1);
  };
  return (
    <>
      <h1>Hello Memo</h1>
      <h1>Count:{count}</h1>
      <button
        onClick={handlebutton}
        className=" mt-4 p-4 flex justify-items-center bg-blue-500"
      >
        Increment
      </button>
      <ReactMemoCount />
    </>
  );
};
