import {registerUser}  from "../services/authServices"
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from 'react'
import '../css/register.css'

function Register() {
  const navigate = useNavigate()
  const [data,setData]=useState(null)
    useEffect(() => {
      if (data && !data.success) {
          const timer = setTimeout(() => {
              setData(null);
          }, 3000);
  
          return () => clearTimeout(timer);
      }
  }, [data]);
    async function handleSubmit(e) {
        e.preventDefault();
        const userData = {
            name,
            email,
            password
        } 
        try{
            const data = await registerUser(userData)
           if(data.success){
            localStorage.setItem("token", data.token)
             navigate("/")
            
            
           }else{
             setData(data)
           }
           
           
        }catch(error){ 
            console.log(error)
        }
    }
    const[name , setName] = useState("")
    const[email , setEmail] = useState("")
    const[password, setpassword] = useState("")

  return ( 
    <>
    {
  data && !data.success && (
    <div className='error-message'>{data.message}</div>
  )
}
    <div className="register">
      <h1>Create Account</h1>
        <form onSubmit={handleSubmit} >
             <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

       <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

       <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e)=>setpassword(e.target.value)}
      />
          <button type="submit">Create Acount</button>
        </form>
      
    </div>

    </>
  )
}

export default Register