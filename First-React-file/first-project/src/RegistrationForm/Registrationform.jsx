import { useState } from "react";
import "./Registration.css";

export const Registration = () => {
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleinputchange = (event) => {
    // console.log(event.target.value);
    const { name, value } = event.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleformsubmit = (event) => {
    event.preventDefault();
    console.log(event.preventDefault());

    console.log(user);
  };
  return (
    <div className="form-container">
      <p>
        Hello My name is{" "}
        <span style={{ color: "red" }}>
          {user.firstname} {user.lastname}
        </span>{" "}
        & Email Id is <span style={{ color: "blue" }}>{user.email}</span> &
        contact number <span style={{ color: "red" }}>{user.phone}</span>
      </p>
      <h1 className="page-title">Registration Form</h1>
      <div className="form-card" role="region" aria-labelledby="signup-title">
        <div className="section-header">
          <h2 id="signup-title">Sign Up</h2>
          <p className="lead muted">
            Please fill the form to create an account
          </p>
        </div>

        <form onSubmit={handleformsubmit}>
          <div className="form-row two-col">
            {/* First Name */}
            <div className="form-group">
              <label htmlFor="firstname">First Name</label>
              <input
                id="firstname"
                name="firstname"
                type="text"
                placeholder="Enter your first name"
                value={user.firstname}
                onChange={handleinputchange}
                required
              />
            </div>
            {/* Last Name */}
            <div className="form-group">
              <label htmlFor="lastname">Last Name</label>
              <input
                id="lastname"
                name="lastname"
                value={user.lastname}
                onChange={handleinputchange}
                type="text"
                placeholder="Enter your last name"
                required
              />
            </div>
          </div>

          {/* Email */}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={user.email}
                onChange={handleinputchange}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          {/* Password */}

          <div className="form-row two-col">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                value={user.password}
                onChange={handleinputchange}
                type="password"
                placeholder="Create a password"
                required
              />
            </div>

            {/* Phone Number */}

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                value={user.phone}
                onChange={handleinputchange}
                type="tel"
                placeholder="(555) 555-5555"
                required
              />
            </div>
          </div>

          <p className="muted text-center">
            By creating an account you agree to our terms & conditions.
          </p>

          <div className="actions">
            <button type="submit" className="btn btn-primary">
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
