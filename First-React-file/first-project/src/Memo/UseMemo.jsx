import { useMemo, useState } from "react";

const ExpensiveComponent = () => {
  const sum = () => {
    console.log("calculating sum");
    let sum = 0;
    for (let i = 0; i <= 1000000; i++) {
      sum = sum + i;
    }

    return sum;
  };

  const total = useMemo(() => sum(), []);
  console.log(total);
  return <p>Sum:{total}</p>;
};

export const UseMemoParentComponent = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <ExpensiveComponent />
      <h1>Hello UseMemo</h1>
      <h1>Re-render Parent:{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Re-RenderMemoParentComponent Button
      </button>
    </>
  );
};
// useMemo -> Optimizes expensive values by memoizing the computed result.
// useCallback -> Optimizes function references by memoizing the function itself.
// useMemo → "Remember the result/value."
// useCallback → "Remember the function."
