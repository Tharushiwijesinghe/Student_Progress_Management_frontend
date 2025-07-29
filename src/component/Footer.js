import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#7338ad] text-white py-4 mt-auto">
      <div className="footer-top border-top "></div>
      <div className="container text-center text-md-start py-5">
        <div className="row">
          {/* Logo & Description */}
          <div className="col-md-4 mb-4 text-center">
            <p className="footer-description">
              Let's try sri lankan cusine with healthy snacks, and can prepare them on request, complemented by bamboo blinds and glass paintings.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <hr className="footer-divider" />
          <p>© 2024 Your Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
