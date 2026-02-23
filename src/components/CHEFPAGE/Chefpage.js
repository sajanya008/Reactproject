import React from 'react'
import PIC3 from '../pimages/PIC3.jpg';
import chef3 from '../pimages/chef3.jpg';
import chef4 from '../pimages/chef4.jpg';
import chef5 from '../pimages/chef5.jpg';

export default function Chefpage() {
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
        fontSize: "60px",
        color: "white",
    }}
     >
    Our Team

   </h1>
    </div>

    <div className="container bg-white mt-2">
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

         Team members

          <span
            style={{
              width: "50px",
              height: "2px",
              backgroundColor: "#f37627",
              display: "inline-block"
            }}
          ></span>
        </h1>

        <h1 className="fw-bold text-center" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,
        fontSize: "50px",}}>Our Master Chefs</h1>
   </div>

        
                    
                          <div className="row g-4">
                    
                            {/* Chef 1 */}
                            <div className="col-lg-4 col-md-6">
                              <div className="chef-card rounded-0 shadow-sm border-0 text-center">
                                <img 
                                  src={chef3}
                                  className="rounded-circle shadow img-fluid mx-auto mt-3"
                                  style={{ width: 250, height: 250, objectFit: 'cover' }}
                                  alt="Chef"
                                />
                                <div className="card-body">
                                  <h5 className="fw-bold">Full Name</h5>
                                  <p className="text-muted small">Designation</p>
                                </div>
                              </div>
                            </div>
                    
                            {/* Chef 2 */}
                            <div className="col-lg-4 col-md-6">
                              <div className="chef-card rounded-0 shadow-sm border-0 text-center">
                                <img 
                                  src={chef4}
                                  className="rounded-circle shadow img-fluid mx-auto mt-3"
                                  style={{ width: 250, height: 250, objectFit: 'cover' }}
                                  alt="Chef"
                                />
                                <div className="card-body">
                                  <h5 className="fw-bold">Full Name</h5>
                                  <p className="text-muted small">Designation</p>
                                </div>
                              </div>
                            </div>
                    
                            {/* Chef 3 */}
                            <div className="col-lg-4 col-md-6">
                              <div className="chef-card rounded-0 shadow-sm border-0 text-center">
                                <img 
                                  src={chef5}
                                  className="rounded-circle shadow img-fluid mx-auto mt-3"
                                  style={{ width: 250, height: 250, objectFit: 'cover' }}
                                  alt="Chef"
                                />
                                <div className="card-body">
                                  <h5 className="fw-bold">Full Name</h5>
                                  <p className="text-muted small">Designation</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          </div>
    </div>
  )
}
