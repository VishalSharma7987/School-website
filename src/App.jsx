
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './HOme/Home'
import About from './Pages/About'
import { Toaster } from "react-hot-toast";
import WhatsApp from './Cooman/Whatsapp';
import Footer from './Component/Footer';
import Navbar from './Component/Navbar';

function App() {
 

  return (
    <>
      <div  className="relative min-h-screen overflow-x-hidden">
          {/* 🌈 Global Background */}
      <div className="fixed top-0 left-0 z-[-2] h-screen w-screen bg-white 
        bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]">
      </div>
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
