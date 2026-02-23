import React from "react";
import chef2 from "../pimages/t1.jpg";
import chef3 from "../pimages/t2.jpg";
import chef4 from "../pimages/t4.jpg";
import "./Test.css";

export default function Testmonial() {
  return (
    <div classNameName="mt-3" style={{ width: "100%", backgroundColor: "white" }}>
      
      {/* FULL WIDTH SECTION */}
      <div style={{ width: "100%", textAlign: "center", paddingTop: "40px" }}>

        {/* Stylish Heading With Lines */}
        <h1
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "15px",
            color: " #f37627",
            fontFamily: "'Lobster', cursive",
            fontSize: "25px",
            marginBottom: "20px",
            width: "100%",
          }}
        >
          <span
            style={{
              width: "60px",
              height: "2px",
              backgroundColor: " #f37627",
              display: "inline-block",
            }}
          ></span>

          Testimonial

          <span
            style={{
              width: "60px",
              height: "2px",
              backgroundColor: " #f37627",
              display: "inline-block",
            }}
          ></span>
        </h1>

        {/* Sub heading */}
        <h1
          className="fw-bold mb-4"
          style={{
            fontFamily: "Nunito, sans-serif",
            fontWeight: 700,
            fontSize: "45px",
          }}
        >
          Our clients say!!!
        </h1>
      </div>

      {/* FULL WIDTH CAROUSEL */}
       <section className="testimonial text-center">
        <div className="container-fluid">

            <div className="heading white-heading">
                Testimonial
         </div>
            <div id="testimonial4" className="carousel slide testimonial4_indicators testimonial4_control_button thumb_scroll_x swipe_x" data-ride="carousel" data-pause="hover" data-interval="5000" data-duration="2000">
             
                <div className="carousel-inner" role="listbox">
                    <div className="carousel-item active">
                        <div class="testimonial4_slide">
                            <img src={chef2} className="img-circle img-responsive" />
                            <p className="text-justify box sb1" >Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                            <span style={{color: "honeydew"}} >Om kumar Kamat</span>
                            <h4>OM Tutorialspoint</h4>
                        <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                       </div>
                    </div>
                    <div className="carousel-item">
                        <div className="testimonial4_slide">
                            <img src={chef4} className="img-circle img-responsive" />
                            <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                            <span style={{color: "honeydew"}} >Kundan Kumar</span>
                            <h4>KT Solution</h4>

                        <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                       </div>
                    </div>
                    <div className="carousel-item">
                        <div className="testimonial4_slide">
                            <img src={chef4} className="img-circle img-responsive" />
                            <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                            <span style={{color: "honeydew"}}  >Vikash Singh</span>
                            <h4>VK Solution</h4>
                            <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                      </div>
                    </div>
                    <div className="carousel-item">
                        <div className="testimonial4_slide">
                            <img src={chef2} className="img-circle img-responsive" />
                            <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                            <span style={{color: "honeydew"}} >Subham Singh</span>
                            <h4>SEO MX</h4>
                           <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                       </div>
                    </div>
                    <div className="carousel-item">
                        <div className="testimonial4_slide">
                            <img src={chef2} className="img-circle img-responsive" />
                            <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                            <span style={{color: "honeydew"}} >Anurag yadav</span>
                            <h4>CODE Theme</h4>
                          <small style={{color:"gold"}}><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i></small>
                       
                        </div>
                    </div>
                    <div className="carousel-item">
                        <div className="testimonial4_slide">
                            <img src={chef3} className="img-circle img-responsive" />
                            <p className="text-justify box sb1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                            <span style={{color: "honeydew"}}  >MD Sajid Khan</span>
                            <h4>MD Creater</h4>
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
