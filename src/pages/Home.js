import React from 'react'
import Nav from '../components/Navigation/Nav';
import Crsl from '../components/Curosel/Crsl';
import About from '../components/ABOUT/About';
import Service from '../components/SERVICE/Service';
import Menu from '../components/MENU/Menu';
import Book from '../components/BOOK/Book';
import Chef from '../components/CHEF/Chef';
import Testmonial from '../components/TESTMONIAL/Testmonial';
import Footer from '../components/FOOTER/Footer';
// import Buttonstyle from '../components/Curosel/ButtonStyl';
export default function Home() {
  return (
    <div>

      <Nav />
      <Crsl />
     {/* <Buttonstyle /> */}
      <About />
      <Service />
      <Menu />
      <Book />
      <Chef />
      <Testmonial />
      <Footer />
    
   
    </div>
  )
}
