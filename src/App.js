import './App.css';
import {Link, Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Gallery from './components/Gallery';
function App() {
  return (
    <div>
        
         <nav>
          <ul style={{listStyle:'none',display:'flex',gap:'20px',justifyContent:'center'}}>
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/about'>About</Link></li>
          <li><Link to='/gallery'>Gallery</Link></li>
          <li><Link to='/contact'>Contact</Link></li>
          </ul>
         
         </nav> 
         <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/gallery' element={<Gallery/>}></Route>
          <Route path='/contact' element={<Contact />}></Route>
         </Routes>
    </div>
  );
}

export default App;