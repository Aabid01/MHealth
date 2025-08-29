import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="py-5" style={{ backgroundColor: "#121212", color: "#fff" }}>
      <div className="container">
        <h2 className="text-primary text-center mb-4">Contact Us</h2>
        
        {/* Contact Form */}
        <form className="mx-auto mb-4" style={{ maxWidth: "500px" }}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" placeholder="Your Name" />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="Your Email" />
          </div>
          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Your Message"></textarea>
          </div>
          <button className="btn btn-primary w-100">Send</button>
        </form>

        {/* Contact Details */}
        <div className="text-center mb-3">
          <p>Address  Address   Address Address   Address Address   Address Address</p>
          <p>Email: <a href="mailto:support@TechWebsite.com" style={{ color: "#fff" }}>support@TechWebsite.com</a></p>
          <p>Phone: <a href="tel:+919999999999" style={{ color: "#fff" }}>+91 9999999999</a></p>
        </div>

        {/* Social Media Links */}
        <div className="d-flex justify-content-center gap-3">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontSize: "1.5rem" }}>
            <FaFacebook />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontSize: "1.5rem" }}>
            <FaInstagram />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontSize: "1.5rem" }}>
            <FaTwitter />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontSize: "1.5rem" }}>
            <FaLinkedin />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontSize: "1.5rem" }}>
            <FaYoutube />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
