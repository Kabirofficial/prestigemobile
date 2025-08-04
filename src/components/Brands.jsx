import React from 'react';
import appleLogo from '../assets/images/apple.png';
import samsungLogo from '../assets/images/samsung.png';
import oppoLogo from '../assets/images/oppo.png';
import realmeLogo from '../assets/images/realme.png';
import vivoLogo from '../assets/images/vivo.png';

const Brands = () => {
  return (
    <section id="brands" className="section brands-section">
        <h2 data-aos="fade-up">We Carry the Brands You Trust</h2>
      <div className="brand-logos" data-aos="fade-up" data-aos-delay="200">
        <img src={vivoLogo} alt="Vivo" />
        <img src={appleLogo} alt="Apple" />
        <img src={samsungLogo} alt="Samsung" />
        <img src={oppoLogo} alt="Oppo" />
        <img src={realmeLogo} alt="Realme" />
      </div>
    </section>
  );
};

export default Brands;