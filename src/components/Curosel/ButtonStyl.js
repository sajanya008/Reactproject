import React from 'react'
import  Image1 from '../pimages/h1.jpg';
import Image2 from '../pimages/PIC3.jpg';
import Styled, {styled} from 'styled-components';
import { Link } from 'react-router-dom';


export default function Buttonstyle() {
    const Button =styled.button`

  background-color: ${(props) => (props.primary ? 'orange' : 'gray')};
  color:white;
  padding:10px 20px;

  font-size: 16px;
  cursor: pointer;
  border-radius:20px;
  border:none;
  &:hover {
  background-color: ${(props) => (props.primary ? '#d6b602ff' :'darkgray')};
  }
  `;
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
    

  <h1 className="fw-bold  display-4 mb-3" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,color:'#ff8f00',
        fontSize: "65px"}}>
     
    <strong>Welcome to Castle Restaurant</strong>
  </h1>

  <h3 className="text-light fs-4" style={{color:'rbga',}} >
   
    “Every meal we make carries one secret ingredient that makes all the difference — love.”
  </h3>
  <div className="mt-3">
      <Link to="/book" className="btn btn-warning btn-lg me-3 px-4 py-2 fw-bold"
       style={{borderRadius:'30px',}}>
        Book a Table
      </Link>
<Button primary>
      <Link to="/menu" 
         style={{ textDecoration:'none',color:'black',fontWeight:'bold'}}>
        View Menu
      </Link>
      </Button>
    </div>

</div>

  </div>
    </div>
    </div>

  )
}

