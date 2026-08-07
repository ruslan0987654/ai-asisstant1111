import React from 'react'
import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import logo from '../chat.png'
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import '../css/navbar.css'
import { useNavigate } from 'react-router-dom'
import { useState,useEffect } from 'react';
import Sidebar from './Sidebar';
function Navbar() { 
  const navigate = useNavigate();
  const sidebarRef = useRef(null);
   const [open, setOpen] = useState(false);
     useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
   useEffect(() => {
  function handleClickOutside(event) {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setOpen(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

/*   function deleteAcount(){
    const token = localStorage.getItem("token")
    localStorage.removeItem("token")
    navigate("/login")
  } */
  return ( 
    <>
    <nav>
      <div className='head'>
         <img src={logo} alt="logo" />
        <h2>
        AI  Asisstant
      </h2>
      
      </div>
      <div className='profil'>
        <Sidebar/>
        
       
        {/* <button onClick={()=>navigate("/account")}>Account</button> */}
       
      </div>
       <div ref={sidebarRef} className='navbar-icon1'>
         <div
          className="navbar-icon"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiMenu size={30} /> : <FiMenu size={30} />}
        </div>
        <div>  {open && (
        <div className="mobile-sidebar">
          <Sidebar />
        </div>
      )}</div>
       </div>

    </nav>
    
    </>
    
  )
}

export default Navbar 