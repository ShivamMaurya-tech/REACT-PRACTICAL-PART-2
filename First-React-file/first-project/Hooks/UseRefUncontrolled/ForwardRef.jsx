import { forwardRef, useId, useRef } from "react";
export const ForwardRef = () => {
  const username = useRef(null);
  const password = useRef(null);
  const handleformsubmit = (e) => {
    e.preventDefault();
    console.log(username.current.value, password.current.value);
  };
  return (
    <>
      <h1>hello forwardref</h1>
      <form onSubmit={handleformsubmit}>
        <BeforeReact19 labels="username" ref={username} />
        <br />
        <BeforeReact19 labels="password" ref={password} />
        <br />
        <button>Submit</button>
      </form>
    </>
  );
};

const BeforeReact19 = forwardRef((props, ref) => {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>{props.labels}</label>
      <input type="text" ref={ref} />
    </>
  );
});

//  <<<<<<<<<<<<<<<=============Forwardref:---> Passing data parent to child without
//  using props and component render then forwardref() helps in it.===============>
