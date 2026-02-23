import React from 'react'
import PIC2 from '../pimages/PIC2.jpg';
import PIC3 from '../pimages/PIC3.jpg';

export default function Bookpageee() {
  return (
    <div>
      
      <div style={{ position: 'relative' }}>
              <img
                src={PIC3}
                alt="Reservation Banner"
                className="img-fluid w-100"
                style={{ height: '400px', width: '100%' }}
              />
      
       <h1
        className="position-absolute top-50 start-50 fw-bold translate-middle"
        style={{
        fontFamily: 'Nunito, sans-serif',
        fontWeight: 700,
        fontSize: "50px",
        color: "white",
    }}
     >
    Reservation

   </h1>
            </div>
      
            <div>
                  {/* <!-- Reservation Section (Full Width, Half Screen Height) --> */}
            <div className="container-fluid p-0 mt-5">
                <div className="row g-0 w-100" style={{minheight: '550px'}}> 
                  
                  {/* <!-- Left Image with Play Button --> */}
                  <div className="col-lg-6 col-md-12 position-relative p-0">
                    <img src={PIC2} alt="Reservation" 
                         className="img-fluid w-100 h-100" 
                         style={{objectfit: 'cover'}}></img>        
                  </div>
            
                  {/* <!-- Right Form Section --> */}
                  <div className="col-lg-6 col-md-12 bg-dark text-white d-flex align-items-center">
                  <div className="p-5 w-100">
                    <h6 className=" fw-semibold mb-2 "  style={{fontFamily: "'Lobster', cursive",fontWeight: 700,
                     fontSize: "25px",color:"#f37627"}} >Reservation</h6>
                    <h1 className="fw-bold mb-4" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,
                     fontSize: "50px"}}>Book A Table Online</h1>
            
                    <form>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <input type="text" className="form-control rounded-0" placeholder="Your Name" required></input>
                        </div>
                        <div className="col-md-6">
                          <input type="email" className="form-control rounded-0" placeholder="Your Email" required></input>
                        </div>
                        <div className="col-md-6">
                          <input type="datetime-local" className="form-control rounded-0" required></input>
                        </div>
                        <div className="col-md-6">
                          <select className="form-select rounded-0">
                            <option selected>No Of People</option>
                            <option>People 1</option>
                            <option>People 2</option>
                            <option>People 3</option>
                            <option>People 4+</option>
                          </select>
                        </div>
                        <div className="col-12">
                          <textarea className="form-control rounded-0" rows="3" placeholder="Special Request"></textarea>
                        </div>
                        <div className="col-12">
                          <button type="submit" className="btn  w-100 py-3 fw-bold rounded-0" style={{backgroundColor:"#f37627"}}>BOOK NOW</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
            
              </div>
              </div>
              </div>
    </div>
  )
}
