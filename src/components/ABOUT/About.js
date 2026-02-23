import React, { useEffect } from 'react'
import pic1 from '../pimages/re1.jpg';
import pic2 from '../pimages/re2.jpg';
import pic3 from '../pimages/re3.jpg';
import pic4 from '../pimages/re4.png';
import "aos/dist/aos.css";
import AOS from "aos"; 
export default function About() {
  useEffect(()=> {
    AOS.init();
    AOS.refresh();
  })
  return (
    <div>
      
<div className="container-fluid  mt-5">
  <div className="row">
   
    <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
      <div className="row g-3">
        <div className="col-6" data-aos="fade-down">
          <img src={pic1} class="img-fluid shadow-sm"  style={{width:'250%', height:'250px'}} alt="pic1"/>
        </div>
        <div className="col-6" data-aos="fade-down">
         <img src={pic2} class="img-fluid  shadow-sm"  style={{width:'250%', height:'250px'}} alt="pic2"/>
        </div>
        <div className="col-6" data-aos="fade-down">
        <img src={pic3} className="img-fluid  shadow-sm"   style={{width:'250%', height:'250px'}} alt="pic3"/>
        </div>
        <div className="col-6" data-aos="fade-down">
          <img src={pic4} className="img-fluid  shadow-sm"  style={{width:'250%', height:'250px'}} alt="pic4"/>
        </div>
        </div>
      </div>

      
      <div className="col-lg-6 col-md-12 ps-lg-5">
      <h5 style={{
   display: "flex",
  alignItems: "center",
  gap: "15px",
  color: "#f37627",
  fontFamily: "'Lobster', cursive",
  fontSize: "25px"
}}>
  about us
  <span style={{
    width: "80px",   // 👈 short line
    height: "3px",
    backgroundColor: "#f37627",
    display: "inline-block",
    marginTop: "5px"
  }}></span>
</h5>

        <h2   style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,
        fontSize: "50px",}}><strong>Welcome to Castle </strong></h2>
          <div className="mx-auto" style={{maxWidth:'800px'}}>
        <p className="text-secondary fs-5">
          At <strong>Castle</strong>, we believe that food is more than just a meal — it’s an experience. 
          For over a decade, our chefs have been blending passion, creativity, and tradition to serve dishes 
          that not only delight the taste buds but also warm the soul. From the freshest ingredients to the 
          finest culinary techniques, every plate is a masterpiece crafted with love and dedication.
        </p>

      </div>
          <div className="row justify-content-center align-items-center mt-2">

        
        <div className="col-md-3 mb-4 mb-md-0">
          <h2 className="fw-bold display-5 mb-0" style={{ color: "#f37627" }}>15</h2>
          <p className="mb-0">Years of <span className="fw-semibold text-dark text-uppercase">Experience</span></p>
        </div>
      <div className="col-md-1 d-none d-md-block border-start border-3" style={{height: "60px", "--bs-border-color": "#f37627",}}></div>


    
        <div className="col-md-3">
         <h2 className="fw-bold display-5 mb-0" style={{ color: "#f37627" }}>50</h2>
          <p className="mb-0">Popular <span className="fw-semibold text-dark text-uppercase">Master Chefs</span></p>
        </div>
      </div>
      <a href="about.html" className="btn mt-3" style={{backgroundColor:"#f37627",borderBlockColor:"#f37627"}}>READ MORE</a>
    </div>
  </div>
</div>
    </div>
  )
}
