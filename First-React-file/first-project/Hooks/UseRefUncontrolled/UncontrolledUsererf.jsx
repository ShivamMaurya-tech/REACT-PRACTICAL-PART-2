import { useRef } from "react";

export const Useref = () => {
  const handleformsubmit = (e) => {
    e.preventDefault();
    console.log(username.current.value, password.current.value);
  };

  const username = useRef(null);
  const password = useRef(null);
  console.log(username);

  return (
    <>
      <h1>Hello useref</h1>
      <div>
        <form onSubmit={handleformsubmit}>
          <span>Username:</span>{" "}
          <input type="text" className="username" ref={username} />
          <span>Password:</span>
          <input type="password" className="password" ref={password} />
          <button>Submit</button>
        </form>
      </div>
    </>
  );
};
