import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

function Mainlayouts() {
  return (
    <>
    <Navbar/>
    <div className='container'>
       
        <main>
            <Outlet/>
        </main>
    </div>
    </>
  )
}

export default Mainlayouts