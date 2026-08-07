import React, { useState } from 'react'
import "../css/DashboardHeader.css"
import { useEffect } from 'react'
import {getRegister}  from "../services/authServices"
function DashboardHeader() {
  const [name, setName] =useState("");
    const [greeting, setGreeting] = useState("");
  useEffect(()=>{
      const hour =  new Date().getHours() ;

    if (hour >= 5 && hour < 12) {
      setGreeting("Good Morning"); 
    } else if (hour >= 12 && hour < 18) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }
    async function fetchName() {
    try {
  const data = await getRegister();
  setName(data.user.name);
} catch (error) {
  // heç nə etməyə ehtiyac yoxdur, artıq "User" olaraq qalacaq
}
    }
    fetchName()
  },[])
  return (<>
    <section className='dashboard-header'>
        <h1>{greeting}</h1>
       <h2>
  {name ? `Welcome back, ${name} 👋` : "Welcome! Guest"}
</h2>
        <p>Countine building your career with AI</p>
    </section>
    
    </>
  )
} 

export default DashboardHeader