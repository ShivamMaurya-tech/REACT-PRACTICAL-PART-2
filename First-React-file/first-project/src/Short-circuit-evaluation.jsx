import { useState } from "react";

export const ShortCircuitEvaluation = () => {
  const [isLoggedIn, setIsloggedIn] = useState(true);
  const [user, setUser] = useState("");
  return (
    <>
      <h1>Short-circuit-Evaluation</h1>
      {isLoggedIn && <h2>You are Logged in</h2>}
      <h3> {user ? ` Hey ${user}` : "Please Login"}</h3>
      <button
        style={{
          fontSize: "30px",
          gap: "60px",
          padding: "30px",
          margin: "30px",
        }}
        onClick={() => setIsloggedIn(!isLoggedIn)}
      >
        Toggle button
      </button>
      <button
        style={{
          fontSize: "30px",
          gap: "60px",
          padding: "30px",
          margin: "30px",
        }}
        onClick={() => {
          setUser("Shivam Maurya");
        }}
      >
        setuser
      </button>
      <button
        style={{
          fontSize: "30px",
          gap: "60px",
          padding: "30px",
          margin: "30px",
        }}
        onClick={() => {
          setUser("");
        }}
      >
        clearuser
      </button>
    </>
  );
};
