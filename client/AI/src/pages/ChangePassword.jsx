import React from 'react'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { changepassword } from '../services/authServices';
import '../css/changePassword.css'
import { FaEye, FaEyeSlash } from "react-icons/fa";

function ChangePassword() {
  const [showPassword, setShowPassword] = useState(false);

function showPasswordHandler() {
    setShowPassword(true); 
}

function hidePasswordHandler() {
    setShowPassword(false);
}
    
    const navigate = useNavigate();
    const [passwordData,
   setPasswordData] = useState({

      currentPassword:"",
      newPassword:"",
      confirmPassword:""

   });

   function handleChange(e){
    setPasswordData({
        ...passwordData,[e.target.name]:e.target.value
    })
   }
  async function handleSubmit() {
  if (passwordData.newPassword !== passwordData.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const data = await changepassword(passwordData);

    console.log(data);

    if (!data.success) {
      alert(data.message);
      return;
    }

    alert("Password updated successfully");
    navigate("/account");
  } catch (error) {
    console.log(error);
    alert(error.message);
  }
}

  return (
    <div className="change-password">

         <h1>
            Change Password
         </h1>

         <input
            type="password"
            name="currentPassword"
            placeholder=
            "Current Password"
            value={
              passwordData.currentPassword
            }
            onChange={handleChange}
         />

        <div className='show'>
          <input
           type={showPassword ? "text" : "password"}
            name="newPassword"
            placeholder=
            "New Password"
            value={
              passwordData.newPassword
            }
            onChange={handleChange}
            
         />
         <div className='icon'> {!showPassword ? (
    <FaEye onClick={showPasswordHandler} />
  ) : (
    <FaEyeSlash onClick={hidePasswordHandler} />
  )}</div>
        </div>

         <input
            type="password"
            name="confirmPassword"
            placeholder=
            "Confirm Password"
            value={
              passwordData.confirmPassword
            }
            onChange={handleChange}
         />

         <button
            onClick={handleSubmit}
         >
            Update Password
         </button>
         <a onClick={()=>navigate("/forgot-password")}>You forget your password ?</a>

      </div>
  )
}

export default ChangePassword