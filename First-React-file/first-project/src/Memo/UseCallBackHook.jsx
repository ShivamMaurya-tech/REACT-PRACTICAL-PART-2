import { memo, useCallback, useState } from "react";

export const UseCallBackHook = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    console.log("Increment inside");
    setCount((prev) => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    console.log("Decrement inside");
    setCount((prev) => prev - 1);
  }, []);

  return (
    <>
      <h1>UseCallBackHook</h1>
      <h1>Count:{count}</h1>
      <Button onClick={increment}>Increment</Button>
      <Button onClick={decrement}>Decrement</Button>
    </>
  );
};

const Button = memo(({ onClick, children }) => {
  console.log(`Rendering Button :${children}`);
  return (
    <>
      <button onClick={onClick}>{children}</button>
    </>
  );
});
