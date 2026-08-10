import { useId } from "react";

export const UseId = () => {
  // useId generates unique id for each elements.but does not generates for list .
  const id = useId();
  return (
    <>
      <h1>hello useId </h1>
      <form>
        <div>
          {/* Here [htmlFor] used for [id] references */}
          <label htmlFor={id + "usernameId"}>Username</label>
          <input type="text" id={id + "usernameId"} />
          <label htmlFor={id + "passwordId"}>Password</label>
          <input type="text" id={id + "passwordId"} />
          <label htmlFor={id + "emailId"}>EmailId</label>
          <input type="text" id={id + "emailId"} />
        </div>
      </form>
    </>
  );
};
