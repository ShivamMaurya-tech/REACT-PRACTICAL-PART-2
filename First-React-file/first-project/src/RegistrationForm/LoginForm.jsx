import { useState } from "react";
import "./LoginForm.css";
export const LoginForm = () => {
  // <=======***************  first method using object*****************=======>
  // const [user, setUser] = useState({
  //   username: "",
  //   password: "",
  // });
  // // console.log(user);

  // const handleinputchange = (event) => {
  //   // console.log(event.target.value);
  //   const { name, value } = event.target;
  //   setUser((prev) => ({ ...prev, [name]: value }));
  // };

  // const handleformsubmit = (event) => {
  //   event.preventDefault();
  //   console.log(event.preventDefault());

  //   console.log(user);
  // };

  // <=======*************** SECOND  METHOD WITHOUT USING OBJECT*****************=======>

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleformsubmit = (event) => {
    event.preventDefault();
    // console.log(event.preventDefault());
    const logindata = {
      username,
      password,
    };
    console.log(logindata);
  };

  return (
    <div className="section-container">
      <div className="form-card">
        <h1>Login Form</h1>
        <form onSubmit={handleformsubmit}>
          {/* for username */}
          <label htmlFor="username">
            <b>Username</b>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="Enter your username"
              value={username}
              // value={user.username}
              onChange={(e) => setUsername(e.target.value)}
              // onChange={handleinputchange}
              required
            />
          </label>
          {/* password */}
          <label htmlFor="password">
            <b>Password</b>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              // value={user.password}
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
              // onChange={handleinputchange}
              required
            />
          </label>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};
