import React from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { resetPassword } from '../services/userServices';
import '../css/resetPassword.css'
function ResetPassword() {
    const {token} =useParams();
    console.log(token)
    const [formData, setFormData]=useState({
        newPassword :"",
        confrimPassword:""
    })
    function handleChange(e){
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
    async function handleSubmit() {
        if(formData.newPassword !==formData.confrimPassword){
            alert("Password do not match")
            return;
        }
        const data = await resetPassword(token, formData)
        alert(data.message)
    }
  return (
      <div className="reset-password">

         <h1>Reset Password</h1>

         <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={formData.newPassword}
            onChange={handleChange}
         />

         <input
            type="password"
            name="confrimPassword"
            placeholder="Confirm Password"
            value={formData.confrimPassword}
            onChange={handleChange}
         />

         <button onClick={handleSubmit}>
            Reset Password
         </button>

      </div>
  )
}

export default ResetPassword