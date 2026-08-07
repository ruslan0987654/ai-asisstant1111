import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getResumeById } from '../services/resumeServices';
import '../css/resumeDetails.css'

function MyresumeDetails() {
     const {id} = useParams();
       const[resume , setResume] = useState(null)
    useEffect(()=>{
        async function fetchResumes() {
            try{
                const data = await getResumeById(id)
                setResume(data.resume)
            }catch(error){
                console.log(error)
            }
        } 
        fetchResumes();
    },[id])

     if (!resume) {
    return <p>Loading...</p>;
  }

  return (
   <div className="resume-preview">
    <h2>{resume.profession}</h2>
    <div className="resume-content">
        <p>{resume.aiResume}</p>
    </div>
</div>
  )
}

export default MyresumeDetails