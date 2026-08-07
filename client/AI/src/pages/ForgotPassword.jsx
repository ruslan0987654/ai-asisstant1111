import React from 'react'
import { useState } from 'react'
import { forgotPassword } from '../services/userServices';
import { useNavigate } from 'react-router-dom';
import '../css/forgatPassword.css'
function ForgotPassword() {
   const navigate = useNavigate()
    const [email,setEmail] = useState("");
    async function handleSubmit() {
       
        const data = await forgotPassword(email)
        console.log(data.token)
         navigate(`/reset-password/${data.token}`)
    }
  return (
    <div className="forgot-password">

         <h1>
            Reset Password
         </h1>

         <p>
            Enter your email address.
         </p>

         <input
            type="email"
            value={email}
            onChange={(e)=>
               setEmail(e.target.value)
            }
            placeholder="Email"
         />

         <button onClick={handleSubmit}> 
            Send Reset Link
         </button>

      </div>
  )
}

export default ForgotPassword