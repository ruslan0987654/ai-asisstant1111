import React from 'react'
import { Link } from 'react-router-dom'
import '../css/card.css'
function Dashboard({title , description , link}) {
  return (
    <Link to={link} className='card'>
        <h2>{title}</h2>
        <p>{description}</p>
 
    </Link>
  ) 
}

export default Dashboard