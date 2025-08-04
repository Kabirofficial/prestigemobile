import React from 'react';
import { FaHeadphones, FaBatteryFull, FaShieldAlt } from 'react-icons/fa';

const Accessories = () => {
  return (
    <section id="accessories" className="section accessories-section">
      <h2 data-aos="fade-up">Enhance Your Mobile Experience</h2>
      <div className="accessories-grid">
        <div className="accessory-item" data-aos="fade-up" data-aos-delay="0">
          <FaShieldAlt className="accessory-icon" size={50} />
          <h3>Cases & Protectors</h3>
          <p>Stylish and protective cases and screen protectors for all major models.</p>
        </div>
        <div className="accessory-item" data-aos="fade-up" data-aos-delay="200">
          <FaBatteryFull className="accessory-icon" size={50} />
          <h3>Chargers & Power Banks</h3>
          <p>Fast-charging solutions and portable power banks to keep you connected.</p>
        </div>
        <div className="accessory-item" data-aos="fade-up" data-aos-delay="400">
          <FaHeadphones className="accessory-icon" size={50} />
          <h3>Headphones & Earbuds</h3>
          <p>Immerse yourself in premium audio with our wide selection of headphones.</p>
        </div>
      </div>
    </section>
  );
};

export default Accessories;