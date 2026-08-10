import { useState } from "react";

export const HooksChallenge = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);
  console.log(typeof (count + step));

  return (
    <div>
      <h1 style={{ fontSize: "40px", margin: "30px" }}>
        Hooks state Challenge
      </h1>

      <h2 style={{ fontSize: "40px", margin: "30px" }}>Count:{count}</h2>
      <span style={{ fontSize: "40px", margin: "30px" }}>
        Step:
        <input
          type="number"
          style={{ fontSize: "40px" }}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
      </span>
      <br />
      <button
        style={{ fontSize: "40px", display: "flex", margin: "30px" }}
        onClick={() => setCount(count + step)}
        disabled={count >= 100}
      >
        Increment
      </button>
      <button
        style={{ fontSize: "40px", display: "flex", margin: "30px" }}
        onClick={() => setCount(count - step)}
        disabled={count <= 0}
      >
        Decrement
      </button>
      <button
        style={{ fontSize: "40px", display: "flex", margin: "30px" }}
        onClick={() => setCount(0)}
      >
        Reset
      </button>
    </div>
  );
};
