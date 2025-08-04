import React from 'react';
import storePhoto from '../assets/images/prestigemobile.jpg';

const OurStore = () => {
  return (
    <section id="store" className="section store-section">
      <div className="store-container">
        <div className="store-info" data-aos="fade-right">
          <h2>Come Say Hello!</h2>
          <p>
            We're proud of our clean, modern, and welcoming store. Our displays are
            designed for you to easily explore the latest devices and accessories.
            Our expert team is always on hand to offer demonstrations and answer any
            questions you might have.
          </p>
        </div>
        <div className="store-image" data-aos="fade-left">
          <img src={storePhoto} alt="The inside of the Prestige Mobile store" />
        </div>
      </div>
    </section>
  );
};

export default OurStore;