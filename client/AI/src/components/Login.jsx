import React from 'react'
import {loginUser}  from "../services/authServices"
import  { useState ,useEffect} from 'react'
import { data, useNavigate } from 'react-router-dom'
import '../css/login.css'
function Login() {
    const navigate = useNavigate()
    const[data,setData]=useState(null)
    useEffect(() => {
    if (data && !data.success) {
        const timer = setTimeout(() => {
            setData(null);
        }, 3000);

        return () => clearTimeout(timer);
    }
}, [data]);
    async function handleLogin(e) {
        e.preventDefault()
        const userData = {
            email, 
            password
        }
        try{
            const data = await loginUser(userData)
            if(data.success){
                localStorage.setItem("token",data.token);
                navigate("/")
                console.log("Token saved")
            }else{
                console.log(data.message)
                setData(data)
            }
        }catch(error){
            console.log(error)
        }
        
    }
    const[email , setEmail] = useState("")
        const[password, setpassword] = useState("")
  return (
    <>
 {
  data && !data.success && (
    <div className='error-message'>{data.message}</div>
  )
}
     <div className="login">
        <h1>Welcome !</h1>
        <form onSubmit={handleLogin} >
           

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
          <button type="submit">Sign in</button>
          
        </form>
        <a onClick={()=>navigate("/register")}>Don't have an account?</a>
      
    </div>

    </>
  )
}

export default Login