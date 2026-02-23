import React from 'react'
import chef4 from '../pimages/chef4.jpg';
import chef3 from '../pimages/chef3.jpg';
import chef5 from '../pimages/chef5.jpg';
import './Chef.css';

export default function Chef() {
  return (
    <div className="container bg-white py-5 mt-5 ">

      <h5 style={{
   display: "flex",
  alignItems: "center",
  justifyContent:"center",
  gap: "15px",
  color: " #f37627",
  fontFamily: "'Lobster', cursive",
  fontSize: "25px"
}}>
  <span style={{
    width: "60px",   // 👈 short line
    height: "2px",
    backgroundColor: " #f37627",
    display: "inline-block",
    marginTop: "5px"
  }}></span>
  Team Members
  <span style={{
    width: "60px",   // 👈 short line
    height: "2px",
    backgroundColor: " #f37627",
    display: "inline-block",
    marginTop: "5px"
  }}></span>
</h5>
      <h1 className="fw-bold text-center" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,
        fontSize: "50px",}}><strong>Our Master Chefs</strong></h1>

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
  )
}
