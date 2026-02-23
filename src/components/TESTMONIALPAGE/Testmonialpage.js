import React from 'react';
import chef2 from "../pimages/t1.jpg";
import chef3 from "../pimages/t2.jpg";
import chef4 from "../pimages/t4.jpg";
import './Testmonial.css';
import PIC3 from '../pimages/PIC3.jpg';

export default function Testmonialpage() {
  return (
    <div>

      {/* Hero Section */}
      <div style={{ position: 'relative' }}>
        <img
          src={PIC3}
          alt="Hero"
          className="img-fluid"
          style={{ height: '400px', width: '100%', objectFit: 'cover' }}
        />

        <h1
          className="position-absolute top-50 start-50 fw-bold translate-middle"
          style={{
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 600,
            fontSize: "60px",
            color: "white",
          }}
        >
          Testimonial
        </h1>
      </div>

      {/* Title */}
      <div className="container py-5 text-center mt-2">
        <h1
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "15px",
            color: "#f37627",
            fontFamily: "'Lobster', cursive",
            fontSize: "25px"
          }}
        >
          <span
            style={{
              width: "50px",
              height: "2px",
              backgroundColor: "#f37627",
              display: "inline-block"
            }}
          ></span>

         Testimonial

          <span
            style={{
              width: "50px",
              height: "2px",
              backgroundColor: "#f37627",
              display: "inline-block"
            }}
          ></span>
        </h1>
   

       <h1  className="fw-bold mb-4" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,
        fontSize: "50px",textAlign:'center'}}>Our clients say!!!</h1>
        </div>

      {/* Testimonial Carousel */}
     <section className="testimonial text-center">
            <div className="container-fluid">
    
                <div className="heading white-heading">
                    Testimonial
             </div>
                <div id="testimonial4" className="carousel slide testimonial4_indicators testimonial4_control_button thumb_scroll_x swipe_x" data-ride="carousel" data-pause="hover" data-interval="5000" data-duration="2000" w-100>
                 
                    <div className="carousel-inner" role="listbox ">
                        <div className="carousel-item active">
                            <div className="testimonial4_slide  d-flex flex-column align-items-center py-4" > 
                                <img src={chef2} className="img-circle img-responsive" />
                                <p className="text-justify box sb1" >Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                                <span style={{color: "#f37627"}} >Om kumar Kamat</span>
                                
                            <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                           </div>
                        </div>
                        <div className="carousel-item">
                            <div className="testimonial4_slide">
                                <img src={chef4} className="img-circle img-responsive" />
                                <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                                <span style={{color: "#f37627"}} >Kundan Kumar</span>
                               
    
                            <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                           </div>
                        </div>
                        <div className="carousel-item">
                            <div className="testimonial4_slide">
                                <img src={chef4} className="img-circle img-responsive" />
                                <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                                <span style={{color: "#f37627"}}  >Vikash Singh</span>
                                
                                <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                          </div>
                        </div>
                        <div className="carousel-item">
                            <div className="testimonial4_slide">
                                <img src={chef2} className="img-circle img-responsive" />
                                <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                                <span style={{color: "#f37627"}} >Subham Singh</span>
            
                               <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                           </div>
                        </div>
                        <div className="carousel-item">
                            <div className="testimonial4_slide">
                                <img src={chef2} className="img-circle img-responsive" />
                                <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                                <span style={{color: "#f37627"}} >Anurag yadav</span>
                                
                              <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                           
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div className="testimonial4_slide">
                                <img src={chef3} className="img-circle img-responsive" />
                                <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                                <span style={{color: "#f37627"}}  >MD Sajid Khan</span>
                               
                                <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                           
                            </div>
                        </div>
                        
                    </div>
                    <a className="carousel-control-prev" href="#testimonial4" data-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </a>
                    <a className="carousel-control-next" href="#testimonial4" data-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </a>
                </div>
            </div>
        </section>
    </div>
  );
}
