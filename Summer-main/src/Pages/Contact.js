import React, { useState } from "react";
import babyimg from "../assets/babyimg.png";
import "./contact.css";

function Contact() {
  const [form, setForm] = useState({ firstName: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // "sending" | "success" | "error"

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ firstName: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-section" id="contact">
      <img src={babyimg} alt="background" className="contact-bg" />

      <div className="contact-form-wrapper">
        <h2 className="contact-title">Get in touch.</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label className="contact-label">First Name</label>
            <input
              type="text"
              name="firstName"
              className="contact-input"
              placeholder="Your first name"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label className="contact-label">Email</label>
            <input
              type="email"
              name="email"
              className="contact-input"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label className="contact-label">Message</label>
            <textarea
              name="message"
              className="contact-textarea"
              rows="5"
              placeholder="Your message..."
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="contact-submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send"}
          </button>

          {status === "success" && (
            <p className="contact-status contact-status--ok">
              Message sent successfully!
            </p>
          )}
          {status === "error" && (
            <p className="contact-status contact-status--err">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;
