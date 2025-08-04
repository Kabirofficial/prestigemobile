import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <h2 data-aos="fade-up">Visit or Contact Us</h2>
      <div className="contact-container">
        <div className="contact-info" data-aos="fade-right">
          <ul className="contact-details">
            <li>
              <FaMapMarkerAlt className="contact-icon" />
              <span>MG Rd, Gaffar Belim, Mangrol, Gujarat 362225</span>
            </li>
            <li>
              <FaPhone className="contact-icon" />
              <span>09714194000</span>
            </li>
            <li>
              <FaClock className="contact-icon" />
              <span>Mon - Sat: 10:00 AM - 9:00 PM | Sun: 10:00 AM - 2:00 PM</span>
            </li>
          </ul>
        </div>
        <div className="map-container" data-aos="fade-left">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.717985018672!2d70.11434547597145!3d21.123806684505833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bfd43df44a6686f%3A0x54fcda206d005196!2sPrestige%20Mobile!5e0!3m2!1sen!2sin!4v1754287289865!5m2!1sen!2sin"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map of Prestige Mobile Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;