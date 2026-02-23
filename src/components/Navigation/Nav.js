import React from 'react'
import logo from '../pimages/logo2.png';
import { NavLink } from 'react-router-dom';
import './Nav.css'



export default function Nav() {
  return (
    <div>
      
 <nav className="navbar navbar-expand-lg navbar-custom fixed-top shadow-sm" style={{height:'70px'}}>
  <div className="container-fluid">

    <NavLink className="navbar-brand d-flex align-items-center" to="#" style={{ position: 'relative',top:'-20px' }}>
      
      {/* BIG LOGO WITHOUT INCREASING NAV HEIGHT */}
      <img
        src={logo}
        alt="Logo"
        className="rounded-circle"
        style={{
          position: "absolute",
          top: "-40px",   // Adjust as needed (logo floats slightly above nav)
          height: "150px",
          width: "150px",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          color: "darkorange",
          fontWeight: "700",
          marginLeft: "95px", // Prevent text from overlapping the logo
        }}
      >
        {/* Castle */}
      </div>

    </NavLink>


      
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse"  data-bs-target="#navbarNav" 
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>

     
      <div className="collapse navbar-collapse"   id="navbarNav" >
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink className="nav-link"  to='/'style={({ isActive }) => ({ color: isActive ? "#f37627" : "white" })}>HOME</NavLink></li>
          <li className="nav-item">
          <NavLink className="nav-link" to='/about' style={({ isActive })=>({color: isActive? "#f37627":"white"})}>ABOUT</NavLink></li>
          <li className="nav-item">
               <NavLink className="nav-link" to='/service'  style={({ isActive })=>({color: isActive? "#f37627":"white"})}>SERVICE</NavLink></li>
          <li className="nav-item">
               <NavLink className="nav-link" to='/menu'  style={({ isActive })=>({color: isActive? "#f37627":"white"})}>MENU</NavLink></li>
        <li className="nav-item">
               <NavLink className="nav-link" to='/contact'  style={({ isActive })=>({color: isActive? "#f37627":"white"})}>CONTACT</NavLink></li>

         
          <li className="nav-item dropdown">
            <NavLink className="nav-link dropdown-toggle" to="#"  role="button" data-bs-toggle="dropdown" aria-expanded="false" style={{color:"white"}} >
              MORE
            </NavLink>
            <ul className="dropdown-menu ">
              <li><NavLink className="dropdown-item" to="/test" style={({ isActive }) => ({
          color: isActive ? "#f37627" : "black",
          fontWeight: isActive ? "bold" : "normal",
          backgroundColor: isActive ? "white" : "transparent", // light orange bg
          })}>Testimonial</NavLink></li>
              <li><NavLink className="dropdown-item" to="/chef"style={({ isActive }) => ({
          color: isActive ? "#f37627" : "black",
          fontWeight: isActive ? "bold" : "normal",
          backgroundColor: isActive ? "white" : "transparent", // light orange bg
        })}>Our Team</NavLink></li>
            </ul>
          </li>

          <li className="nav-item">
            <NavLink
  to="/book"
  className="btn ms-2 rounded-pill text-white"
  style={{ backgroundColor: "#f37627", borderColor: "#f37627" }}
>
  BOOK A TABLE
</NavLink>
        </li>
        </ul>
      </div>
    </div>
  </nav>
    </div>
  )
}
