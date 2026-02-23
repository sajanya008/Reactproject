import React from 'react'
import  Image1 from '../pimages/dd.jpg';
import Image2 from '../pimages/PIC3.jpg';


export default function Crsl() {
  return (
 
    <div>
       <div id="demo" class="carousel slide" data-bs-ride="carousel">

    
    <div className="carousel-indicators">
      <button type="button" data-bs-target="#demo" data-bs-slide-to="0" class="active"></button>
      <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
      
    </div>

   
    <div className="carousel-inner">
      <div className="carousel-item active">
        <img src={Image1} className="d-block" style={{width:'100%',height:'650px'}} alt="Image1"/>
      </div>

      <div className="carousel-item">
        <img src={Image2} className="d-block" style={{width:'100%',height:'650px'}} alt="Image2"/>
      </div>

      
<div className="carousel-caption d-flex flex-column justify-content-center h-100 align-items-start text-start" style={{left:'5%', right:'auto', maxWidth:'600px'}}> 
    

  <h1 className="fw-bold  display-4 mb-3" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,color:'#f37627',
        fontSize: "65px"}}>
     
    <strong>Welcome to Castle Restaurant</strong>
  </h1>

  <h3 className="text-light fs-4" style={{color:'rbga',}} >
   
    “Every meal we make carries one secret ingredient that makes all the difference — love.”
  </h3>
  <div className="mt-3">
      <a href="/book" className="btn btn-warning btn-lg me-3 px-4 py-2 fw-bold"
        style={{ backgroundColor: "#f37627", borderColor: "#f37627" ,borderRadius:"30px" }}>
        Book a Table
      </a>

      <a href="/menu" className="btn btn-outline-light btn-lg px-4 py-2 fw-bold"
         style={{borderRadius:'30px',}}>
        View Menu
      </a>
    </div>

</div>

  </div>
    </div>
    </div>

  )
}
