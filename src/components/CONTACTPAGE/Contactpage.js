import React from 'react'
import PIC3 from '../pimages/PIC3.jpg';

export default function Contactpagee() {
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
        className="position-absolute top-50 start-50 fw-bold translate-middle"
        style={{
        fontFamily: 'Nunito, sans-serif',
        fontWeight: 700,
        fontSize: "60px",
        color: "white",
    }}
     >
      Contact Us

   </h1>

  
</div>

  


      {/* Main Contact Section */}
      <section className="container py-5">

        {/* Top 3 Categories */}
        <div className="row text-center mb-5">

          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">Booking <span style={{color:"#f37627"}}>——</span></h4>
            <p><i className="bi bi-envelope " style={{color:"#f37627"}}></i> book@example.com</p>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">General <span style={{color:"#f37627"}}>——</span></h4>
            <p><i className="bi bi-envelope "style={{color:"#f37627"}}></i> info@example.com</p>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">Technical <span style={{color:"#f37627"}}>——</span></h4>
            <p><i className="bi bi-envelope " style={{color:"#f37627"}}></i> tech@example.com</p>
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
                  <button className="btn ms-5 rounded-pill text-white"
  style={{ backgroundColor: "#f37627", borderColor: "#f37627" }}>Send</button>
                </div>

              </div>
            </form>
          </div>

        </div>

      </section>
      
    </div>
  )
}
