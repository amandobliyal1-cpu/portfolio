import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="card">
      <h2>Get in Touch</h2>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's talk!</h3>
          <p>
            I'm always open to discussing new projects, creative ideas, or
            opportunities to collaborate.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>AmanDobliyal@gmail.com</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone-alt"></i>
              <span>+91 00000 00000</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Mumbai, Maharashtra, India</span>
            </div>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/amandobliyal1-cpu"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fab fa-github"></i>
            </a>
            <a href="#">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#">
              <i className="fab fa-x"></i>
            </a>
          </div>
        </div>

        <div className="contact-form">
          {sent ? (
            <div className="form-success">
              Thanks for reaching out, {form.name || "friend"}! I'll get
              back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                value={form.email}
                onChange={handleChange}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                value={form.message}
                onChange={handleChange}
              />
              <button type="submit">Send Message</button>
            </form>
          )}
        </div>
      </div>

      <div className="map-container">
        <iframe
          title="location-map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.22272773149!2d72.85103867922494!3d19.229122535614025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b187b227565b%3A0x6b501cc07463dd16!2sItvedant%20-%20Borivali!5e0!3m2!1sen!2sin!4v1773659500809!5m2!1sen!2sin"
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
        />
      </div>
    </section>
  );
}
