import { useEffect, useState } from "react";
import "./Effect.css";

export const ReactEffect = () => {
  const [count, setCount] = useState(0);

  const [date, setDate] = useState();

  const [message, setMessage] = useState("");

  // applying the setinterval to count value every time.
  // this is made for another practical
  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer); // <***********Cleanup function**********>
  }, []);

  // handling the count state
  useEffect(() => {
    console.log({ count });
  }, [count]);
  // handling the date
  useEffect(() => {
    setInterval(() => {
      const d = new Date();
      const updatetime = d.toLocaleString("en", { hour12: true });
      setDate(updatetime);
    }, 1000);
  }, []);

  // handling the message state
  useEffect(() => {
    console.log(message);
  }, [message]);

  // handling the title of the browser
  useEffect(() => {
    document.title = `count:${count}`;
  }, [count]);
  const handleinputchange = (e) => {
    setMessage(e.target.value);
  };
  return (
    <>
      <h1>Hello Shivam Maurya</h1>
      <h1>Count:{count}</h1>
      <h1>Date:{date}</h1>

      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
      <h1>Name:{message}</h1>
      <input
        type="text"
        className="input-box"
        value={message}
        onChange={handleinputchange}
      />
    </>
  );
};

// <============******Important Line ********========>

//1. useeffect is a type of hooks in which we deal with side effects with the help
// of dependency of an array.

// 2.This is render at once untill dependency applied in it.
// Syntax==>useEffect(()=>{},[])    //callback function and dependency of an array.
// for Example:->useEffect(() => {
//     console.log({ count });
//   }, []);
