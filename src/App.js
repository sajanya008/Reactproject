import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import Aboutpagee from './pages/Aboutpagee';
import Servicepagee from './pages/Servicepagee';
import Menupagee from './pages/Menupagee';
import Contactpagee from './pages/Contactpagee';
import Testmonialpagee from './pages/Testmonialpagee';
import Bookpagee from './pages/Bookpagee';
import Chefpagee from './pages/Chefpagee';



const App = () => {
  return (
   <>
   <Router>
    {/* <nav>
      <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/contact">contact</Link>  
        </nav> */}
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<Aboutpagee/>}/>
      <Route path='/service' element={<Servicepagee/>}/>
      <Route path='/menu' element={<Menupagee/>}/> 
      <Route path='/contact' element={<Contactpagee/>}/>
      <Route path='/book' element={<Bookpagee/>}/> 
      <Route path='/test' element={<Testmonialpagee/>}/>
      <Route path='/chef' element={<Chefpagee/>}/>
      </Routes>
   </Router>
   </>
      
  );
}

export default App;
