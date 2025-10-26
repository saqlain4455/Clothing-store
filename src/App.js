import React from 'react';
import './App.css';
import Home from './Pages/Home';
import NavBar from './components/NavBar';
import { Route, Routes } from 'react-router-dom';
import Cart from './Pages/Cart';
import { ToastContainer } from 'react-toastify';
function App() {
  return (
    <div className=' min-h-screen   cd  bg-slate-900   text-white   '  >
     <NavBar />
     
  
    <div className="h-full w-full">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Cart />} />

    </Routes>
    <ToastContainer />
  </div>
 

    </div>

      
  );
}

export default App;
