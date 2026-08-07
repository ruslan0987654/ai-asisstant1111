 import React from 'react'
import ResumeForm from '../components/ResumeForm'
import ResumePreview from '../components/ResumePreview'
 import "../css/resume.css"
 import { useState } from 'react'
 function Resume() {
   const[generatedResume, setGeneratedResume] = useState("")
    const[loading,setLoading] =useState("");
    const [message,setMessage]=useState("")
   return (
     <div className='resume-page'> 

      <ResumeForm setGeneratedResume={setGeneratedResume}
      setLoading={setLoading}
      setMessage={setMessage}
       loading={loading}
      />
      <ResumePreview  generatedResume={generatedResume}
      loading={loading}
      message={message}/>

     </div>
   )
 }
  
 export default Resume