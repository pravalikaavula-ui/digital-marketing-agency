import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values) {
    const newErrors = {};

    if (!values.name.trim()) newErrors.name = "Name is required.";

    if (!values.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!values.message.trim()) newErrors.message = "Message is required.";

    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false); // hide success when user edits again
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // In real projects, you would send this to an API.
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  }

  return (
    <div className="contactPage">
      <section className="contactHero">
        <h1>Contact</h1>
        <p>
          Tell us about your goals. We’ll reply with a simple plan and next steps
          for SEO, ads, or social growth.
        </p>
      </section>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            aria-invalid={!!errors.name}
          />
          {errors.name && <div className="errorText">{errors.name}</div>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <div className="errorText">{errors.email}</div>}
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="What do you want to improve? (SEO, ads, social, etc.)"
            rows={5}
            aria-invalid={!!errors.message}
          />
          {errors.message && <div className="errorText">{errors.message}</div>}
        </div>

        <div className="btnRow">
          <button className="btn btnPrimary" type="submit">
            Send Message
          </button>
          <button
            className="btn btnSecondary"
            type="button"
            onClick={() => {
              setForm({ name: "", email: "", message: "" });
              setErrors({});
              setSubmitted(false);
            }}
          >
            Clear
          </button>
        </div>

        {submitted && (
          <div className="successBox">✅ Message sent! We’ll get back to you soon.</div>
        )}
      </form>
    </div>
  );
}
