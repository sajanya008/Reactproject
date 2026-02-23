import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">

      {/* TOP WAVE SHAPE */}
      <div className="footer-wave">
        <svg viewBox="0 0 1440 320">
          <path
            fill="#ffffffff"
            d="M0,160L80,154.7C160,149,320,139,480,144C640,149,800,171,960,176C1120,181,1280,171,1360,165.3L1440,160V0H0Z"
          ></path>
        </svg>
      </div>

      {/* FOOTER CONTENT */}
      <div className="container mt-1 md-2 text-light">
        <div className="row">

          {/* ABOUT */}
          <div className="col-md-4 mb-4">
            <h4 className=" fw-bold" style={{color:'#f37627'}}>Castle Restaurant</h4>
            <p className="footer-text">
              Enjoy premium dining with handcrafted dishes, warm ambiance,
              and a delicious experience crafted with passion.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold" style={{color:'#f37627'}}>Quick Links</h5>
            <ul className="footer-links">
              <li>Home</li>
              <li>About Us</li>
              <li>Menu</li>
              <li>Reservation</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold" style={{color:'#f37627'}}>Contact Us</h5>
            <p><i className="bi bi-geo-alt-fill" style={{color:'#f37627'}}></i> Mvoor Road, Calicut, Kerala</p>
            <p><i className="bi bi-telephone-fill"style={{color:'#f37627'}}></i> 0123456789</p>
            <p><i className="bi bi-envelope-fill "style={{color:'#f37627'}}></i> castlecalicut@gmail.com</p>

            <div className="social-icons">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-twitter"></i>
              <i className="bi bi-youtube"></i>
            </div>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        © 2024 Castle Restaurant. All Rights Reserved.
      </div>

    </footer>
  );
}
