import React from 'react'
import {NavLink} from 'react-router-dom'
import {FaHome} from 'react-icons/fa'
import {FaFileAlt} from 'react-icons/fa'
import {FaMicrophone} from 'react-icons/fa'
import {FaCode} from 'react-icons/fa'
import { FaUser } from "react-icons/fa";
import '../css/sidebar.css'
function Sidebar() {
  return ( 
    <aside>
        <ul>
            <li><NavLink to='/' end > <div className='icon'><FaHome/> <span>Home</span></div></NavLink></li>
            <li><NavLink to='/resume'><div className='icon'><FaFileAlt/> <span>Resume</span></div></NavLink></li>
            <li><NavLink to='/interview'><div className='icon'><FaMicrophone/> <span>Interview</span></div></NavLink></li>
            <li><NavLink to='/code-review'><div className='icon'><FaCode/> <span>CodeReview</span></div></NavLink></li>
            <li><NavLink to='/account'><div className='icon'><FaUser/> <span>Account</span></div></NavLink></li>
        </ul>
    </aside>
  ) 
}

export default Sidebar