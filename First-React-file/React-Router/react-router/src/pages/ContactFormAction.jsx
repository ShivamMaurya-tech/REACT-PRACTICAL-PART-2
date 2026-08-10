import { Form } from "react-router-dom";
import "./ContactForm.css";
export const ContactFormAction = async ({ request }) => {
  try {
    const res = await request.formData();
    const data = Object.fromEntries(res);
    console.log(data);
    console.log(res);
    return null;
  } catch (error) {
    console.log(error.message);
    return null;
  }
};

export const Contact = () => {
  return (
    <>
      <div className="section-container">
        <div className="form-card">
          <h1>Contact Form </h1>
          <Form method="POST" action="/contact">
            {/* for username */}
            <label htmlFor="username">
              <b>Username</b>
              <input
                id="username"
                type="text"
                name="username"
                autoComplete="off"
                placeholder="Enter your username"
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
                required
              ></textarea>
            </label>
            <button type="submit">Send Message</button>
          </Form>
        </div>
      </div>
    </>
  );
};
