import React, { useState } from "react";
import "./contact.css";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "1d7f06e2-e96f-46b4-9e3e-8913aafa9ce8");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      alert("Message sent successfully!");
      event.target.reset();
    } else {
      alert("Something went wrong. Please try again!");
    }
  };

  return (
    <div className="contact-section" id="contact-me">
      {/* Left Side - Contact Info */}
      <div className="contact-info">
        <h2>Get in Touch</h2>
        <p>
          Feel free to reach out to me anytime. I’m open to discussions,
          collaborations, and new opportunities.
        </p>
        <ul>
          <li><strong>Email:</strong> adilmzp22@gmail.com</li>
          <li><strong>Phone:</strong> +91 9801579924</li>
          <li><strong>Location:</strong> MuzaffarPur, Bihar, India </li>
        </ul>
      </div>

      {/* Right Side - Contact Form */}
      <form className="contact-form" onSubmit={onSubmit}>
        <h3>Contact Me</h3>

        <label htmlFor="name">Name</label>
        <input type="text" name="name" placeholder="Enter your name" required />

        <label htmlFor="email">Email</label>
        <input type="email" name="email" placeholder="Enter your email" required />

        <label htmlFor="phone">Phone No</label>
        <input type="text" name="phone" placeholder="Enter your phone number" />

        <label htmlFor="message">Message</label>
        <textarea name="message" rows="5" placeholder="Enter your message" required></textarea>

        <button type="submit">Submit Now</button>
      </form>
    </div>
  );
};

export default Contact;
