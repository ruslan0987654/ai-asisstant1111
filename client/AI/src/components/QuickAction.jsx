import React from 'react'
import { Link } from 'react-router-dom'
import "../css/quick.css"
function QuickAction({ title,description,link , buttonText}) {
  return (
  <div className='quick-card'>
   
     <h3>{title}</h3>
     <p>{description}</p>
      <Link to={link} className='quick-btn'>
           {buttonText}
      </Link>

  </div>
  )  
}

export default QuickAction