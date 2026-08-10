import { useReducer } from "react";

const reducer = (state, action) => {
  console.log(state, action);
  //   if (action.type === "increment") return state + 1;
  //   if (action.type === "decrement") return state - 1;
  //   if (action.type === "reset") return (state = 0);

  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };

    default:
      return state;
  }
};
const initialState = { count: 0 };

export const UseReducerComponent = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <h1 className=" text-center font-extrabold">Hello useReducer</h1>
      <h1>{state.count}</h1>
      <button
        onClick={() => dispatch({ type: "increment" })}
        className={
          " bg-blue-600 hover:bg-blue-800 text-white flex p-2 mt-4 border-2  "
        }
      >
        Increment
      </button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        className={
          " bg-blue-600 hover:bg-blue-800 text-white flex p-2 mt-4 border-2 "
        }
      >
        Decrement
      </button>
      <button
        onClick={() => dispatch({ type: "reset" })}
        className={
          " bg-blue-600 hover:bg-blue-800 text-white flex p-2 mt-4 border-2 "
        }
      >
        Reset
      </button>
    </>
  );
};

// USEREDUCER=========>SYNTAX:---> const [count, dispatch] = useReducer(reducer, 0);
// THIS SYTAX SIGNIFIES THAT THE DISPATCH IS A FUNCTION AND INVOKE AN ACTION WHICH IS FOLLOWED BY REDUCER.
