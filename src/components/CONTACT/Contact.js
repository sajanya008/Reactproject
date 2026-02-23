import React from 'react';
import PIC3 from '../pimages/PIC3.jpg';

export default function Contact() {
  return (
    <div>
<div style={{ position: 'relative' }}>
  <img
    src={PIC3}
    alt="Contact Banner"
    className="img-fluid w-100"
    style={{ height: '400px', width: '100%' }}
  />

  <h1
    className="text-center text-white fw-bold"
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      fontStyle: 'italic',
      fontSize: '30px',
      textShadow: '3px 3px 12px rgba(0,0,0,0.7)',
    }}
  >
    CONTACT US
  </h1>
</div>

  


      {/* Main Contact Section */}
      <section className="container py-5">

        {/* Top 3 Categories */}
        <div className="row text-center mb-5">

          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">Booking <span className="text-warning">——</span></h4>
            <p><i className="bi bi-envelope text-warning"></i> book@example.com</p>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">General <span className="text-warning">——</span></h4>
            <p><i className="bi bi-envelope text-warning"></i> info@example.com</p>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">Technical <span className="text-warning">——</span></h4>
            <p><i className="bi bi-envelope text-warning"></i> tech@example.com</p>
          </div>

        </div>


        {/* Map + Contact Form */}
        <div className="row g-4">

          {/* Google Map */}
          <div className="col-lg-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d795114.4317848793!2d75.698904953925!3d11.246049483800128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65938563d4747%3A0x32150641ca32ecab!2sKozhikode%2C%20Kerala!5e0!3m2!1sen!2sin!4v1763099179285!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>

          {/* Contact Form */}
          <div className="col-lg-6">
            <form>
              <div className="row g-3">

                <div className="col-md-6">
                  <input type="text" className="form-control" placeholder="Your Name" />
                </div>

                <div className="col-md-6">
                  <input type="email" className="form-control" placeholder="Your Email" />
                </div>

                <div className="col-12">
                  <input type="text" className="form-control" placeholder="Subject" />
                </div>

                <div className="col-12">
                  <textarea className="form-control" rows="6" placeholder="Message"></textarea>
                </div>

                <div className="col-12 text-end">
                  <button className="btn btn-warning px-4">Send</button>
                </div>

              </div>
            </form>
          </div>

        </div>

      </section>

      <footer className="footer-section">

        {/* WAVE TOP */}
        <div className="footer-wave">
          <svg viewBox="0 0 1440 320">
            <path
              fill="#fcfffcff"
              d="M0,160L80,154.7C160,149,320,139,480,144C640,149,800,171,960,176C1120,181,1280,171,1360,165.3L1440,160V0H0Z"
            />
          </svg>
        </div>

        <div className="container mt-1 text-light">
          <div className="row">

            <div className="col-md-4 mb-4">
              <h4 className="text-warning fw-bold">Castle Restaurant</h4>
              <p className="footer-text">
               Enjoy premium dining with handcrafted dishes, warm ambiance, and a delicious experience crafted with passion.
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <h5 className="text-warning fw-bold">Quick Links</h5>
              <ul className="footer-links">
                <li>Home</li>
                <li>About Us</li>
                <li>Menu</li>
                <li>Reservation</li>
                <li>Services</li>
                <li>Contact</li>
              </ul>
            </div>

            <div className="col-md-4 mb-4">
              <h5 className="text-warning fw-bold">Contact Us</h5>
              <p><i className="bi bi-geo-alt-fill text-warning"></i> Mvoor Road, Calicut, Kerala</p>
              <p><i className="bi bi-telephone-fill text-warning"></i> 0123456789</p>
              <p><i className="bi bi-envelope-fill text-warning"></i> castlecalicut@gmail.com</p>

              <div className="social-icons">
                <i className="bi bi-facebook"></i>
                <i className="bi bi-instagram"></i>
                <i className="bi bi-twitter"></i>
                <i className="bi bi-youtube"></i>
              </div>
            </div>

          </div>
        </div>

        <div className="footer-bottom">
          © 2024 Castle Restaurant. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}
