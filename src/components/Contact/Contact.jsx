import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  // to keep the state of the data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // handle the change of the state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // submit the change
  const handleSubmit = (e) => {
    e.preventDefault();

    // fake send logic
    console.log("Form submitted:", formData);

    // show success message
    setSubmitted(true);

    // reset form after 2 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <div className="contact-form-container" id="contacts">
      <h2>Contact Me</h2>
      {submitted && (
        <p className="success-message">Message sent successfully!</p>
      )}

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          />
        </label>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
