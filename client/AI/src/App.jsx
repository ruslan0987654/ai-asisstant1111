import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home' 
import Resume from './pages/Resume'
import Interview from './pages/Interview'
import CodeReview from './pages/CodeReview'
import Mainlayouts from './layouts/Mainlayouts'
import Register from './components/Register'
import Login from './components/Login'
import MyResumes from './pages/MyResumes'
import MyresumeDetails from './pages/MyresumeDetails'
import EditResume from './pages/EditResume'
import ProctedRoute from './components/ProctedRoute'
import MyInterview from './pages/MyInterview'
import Suggestion from './components/Suggestion'
import Account from './pages/Account'
import ChangePassword from './pages/ChangePassword'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

function App() {
  return ( 
     
   <Routes>
    
   
    <Route path='/' element={<Mainlayouts/>} >
    <Route index element={<Home/>}/>
    <Route path="/resume" element={<Resume/>}/>
    <Route path="/interview" element={<Interview/>}/>
    <Route path="/code-review" element={<CodeReview/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/my-resumes" element={<ProctedRoute><MyResumes/></ProctedRoute>}/>
    <Route path="/resume-details/:id" element={<ProctedRoute><MyresumeDetails/></ProctedRoute>}/>
    <Route path="/edit-resume/:id" element={<ProctedRoute><EditResume/></ProctedRoute>}/>
    <Route path="/my-interview" element={<ProctedRoute><MyInterview/></ProctedRoute>}/>
    <Route path="/account" element={<ProctedRoute><Account/></ProctedRoute>}/>
    <Route path="/change-password" element={<ProctedRoute><ChangePassword/></ProctedRoute>}/>
    <Route path="/forgot-password" element={<ProctedRoute><ForgotPassword/></ProctedRoute>}/>
    <Route path="/reset-password/:token" element={<ResetPassword/>}/>
  {/*   <Route path="/sugesstion" element={<Suggestion/>}/> */}

    </Route>
   </Routes>
  )
}

export default App