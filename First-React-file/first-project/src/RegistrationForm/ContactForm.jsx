// import { useState } from "react";
import { useState } from "react";
import "./ContactForm.css";
export const ContactForm = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    message: "",
  });

  const handleinputchange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleformsubmit = (e) => {
    e.preventDefault();
    console.log(user);
  };
  return (
    <div className="section-container">
      <div className="form-card">
        <h1>Contact Form </h1>
        <form onSubmit={handleformsubmit}>
          {/* for username */}
          <label htmlFor="username">
            <b>Username</b>
            <input
              id="username"
              type="text"
              name="username"
              autoComplete="off"
              placeholder="Enter your username"
              value={user.username}
              onChange={handleinputchange}
              required
            />
          </label>
          {/*EMAIL ID */}
          <label htmlFor="email">
            <b>email</b>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="off"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleinputchange}
              required
            />
          </label>
          {/* Message Section */}

          <label htmlFor="message">
            <b>Message</b>
            <textarea
              name="message"
              id="message"
              type="message"
              rows={6}
              autoComplete="off"
              value={user.message}
              onChange={handleinputchange}
              required
            ></textarea>
          </label>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};
