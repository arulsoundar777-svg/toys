import logo from './logo.svg';
import './App.css';
import Pro1 from './pages/Pro1';
import jeep from './constant/Jeep';
import trans from './constant/Transformer';
import Nav from './home/Nav';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Kidscars from './constant/Kidscars';
import Home from'./pages/Home';
import Cart from './pages/Tester'
import Fav from './pages/Fav';
import Footer from './home/Footer';


function App() {
  return (
    <div >
      
      <BrowserRouter>
      {/* <Tester/> */}
      <Nav/>
      <Routes>
         <Route path="/" element={<Home/>}/>
        <Route path="/jeep" element={  <Pro1 data={jeep}/>}/>
        <Route path='/Kidscar' element={  <Pro1 data={Kidscars}/>}/>
        <Route path='/Transformer' element={  <Pro1 data={trans}/>}/>
        <Route path="/Cart" element={<Cart/>}/>
        <Route path="/Fav" element={<Fav/>}/>


        </Routes>  
        <Footer/>     
      </BrowserRouter>

    </div>
  );
}

export default App;
