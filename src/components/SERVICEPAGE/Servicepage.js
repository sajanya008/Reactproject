import React from 'react';
import PIC3 from '../pimages/PIC3.jpg';
import './Servicepage.css';

export default function Servicepage() {
  return (
    <div>

      {/* HERO BANNER */}
      <div style={{ position: 'relative' }}>
        <img
          src={PIC3}
          alt="Hero"
          className="img-fluid"
          style={{ height: '400px', width: '100%', objectFit: 'cover' }}
        />

        <h1
          className="position-absolute top-50 start-50 translate-middle fw-bold"
          style={{
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 700,
            fontSize: '50px',
            color: 'white',
          }}
        >
          Our Service
        </h1>
      </div>

      {/* TITLE */}
      <section className="bg-white py-5 text-center">
    <div className="container">

     
      <div className="d-flex justify-content-center align-items-center mb-3">
       <h1 style={{
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "15px",
  color: "#f37627",
  fontFamily: "'Lobster', cursive",
  fontSize: "25px"
}}>
  
  <span style={{
    width: "50px",
    height: "2px",
    backgroundColor: "#f37627",
    display: "inline-block"
  }}></span>

  Our Services

  <span style={{
    width: "50px",
    height: "2px",
    backgroundColor: "#f37627",
    display: "inline-block"
  }}></span>

</h1>

      </div>
      <h1 className="mb-4" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,
        fontSize: "50px",}}><strong>Explore Our Services</strong></h1>

<div className="container   bg-white bg-opacity-25 py-5 mt-5">
      <div className="row">
            <div className="col-lg-3 col-md-6">
                    <div className="card  service-card rounded-0">
                        <div className="card-header border-0 text-center">
                       <i className="bi-person-fill fs-1 " style={{color:"#f37627"}}></i>
                       </div>
                        <div className="card-body">
                          <h5 className="card-title text-center fw-bold text-dark">Master chef</h5>
                          <p className="card-text text-center">Fusce feugiat malesuada odio morbi nc cdio,gravida at,Maeceanc
                            tristique orci ac sem. Duis ultricies pharetra magnaonec accumsan.
                          </p>
                        </div>
                </div>
            </div>
            <div className="col-lg-3 col-md-6">
            <div className="card service-card rounded-0">
                <div className="card-header  text-center border-0">
                  <i className="bi bi-cup-hot fs-1" style={{color:"#f37627"}}></i>
                </div>
                <div className="card-body">
                  <h5 className="card-title text-center fw-bold text-dark">Quality Foods</h5>
                  <p className="card-text text-center">Arenean nonummy hendrerit mau phase intes nascetur ridic ulusm dui fusce feu cras vitae neque turpis,in luctus Done placerat tempus litora
                  </p>
                </div>
            </div>
            </div>

            
            <div className="col-lg-3 col-md-6">
              <div className="card  service-card rounded-0">
                  <div className="card-header text-center border-0 ">
                     <i className="bi-cart-fill fs-1" style={{color:"#f37627"}}></i>
                     </div>
                     <div className="card-body">
                  <h5 className="card-title text-center fw-bold text-dark">Online Orders</h5>
                  <p className="card-text text-center">Arenean nonummy hendrerit mau phase intes nascetur ridic ulusm dui fusce feu cras vitae neque turpis,in luctus Done placerat tempus litora
                  </p>
                </div>
            </div>
            </div>
            
        <div className="col-lg-3 col-md-6">
              <div className="card service-card rounded-0">
                  <div className="card-header text-center border-0 ">
                    <i className="bi bi-headset fs-1" style={{color:"#f37627"}}></i>
                     </div>
                     <div className="card-body">
                  <h5 className="card-title text-center fw-bold text-dark">24/7 Services</h5>
                  <p className="card-text text-center">Arenean nonummy hendrerit mau phase intes nascetur ridic ulusm dui fusce feu cras vitae neque turpis,in luctus Done placerat tempus litora
                  </p>
                 </div>
            </div>
            </div>
       </div>
       </div>

    </div>
</section>
</div>

   
  );
}
