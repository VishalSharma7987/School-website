
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './HOme/Home'
import { Toaster } from "react-hot-toast";
import WhatsApp from './Cooman/Whatsapp';
import Footer from './Component/Footer';
import Navbar from './Component/Navbar';

function App() {
 

  return (
    <>
      <div  className="relative min-h-screen overflow-x-hidden bg-cream">
         {/* Toast global */}
         <Navbar/>
      <Toaster position="top-right" reverseOrder={false} />
             <Routes>
              <Route path='/' element = {<Home/>} />
             </Routes>
              {/* Floating WhatsApp + Call Buttons */}
      <WhatsApp />
      <Footer/>
             
      </div>
    </>
  )
}

export default App
