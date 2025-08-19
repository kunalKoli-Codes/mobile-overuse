import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5 shadow-lg">
      <div className="container text-center">
        <p className="mb-1">© 2025 Digital Wellness Initiative</p>
        <small>
          Sources: American Academy of Pediatrics, World Health Organization, Common Sense Media
        </small>
        <div className="mt-3">
          <a href="https://twitter.com" className="text-white me-3">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="https://facebook.com" className="text-white me-3">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="https://instagram.com" className="text-white">
            <i className="bi bi-instagram"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
