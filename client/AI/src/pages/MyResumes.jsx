import React, { useEffect, useState } from 'react'
import { getMyResumes , deleteResume } from '../services/resumeServices'
import { useNavigate } from 'react-router-dom'
import  '../css/my-resumes.css'
function MyResumes() {
    const navigate = useNavigate();
    useEffect(()=>{
        async function fetchResumes() { 
            
            try{
                const data = await getMyResumes();
                setResumes(data.resumes)
            }catch(error){
                console.log(error)
            }
        }
        fetchResumes()
    },[])
    const [resumes , setResumes] = useState([])
    async function handleDelete(id) {
        const confrimDelete = window.confirm("Are you sure?")
        if(!confrimDelete) return ;
        try{
            const data = await deleteResume(id)
            setResumes(resumes.filter((resume)=>resume._id !== id))
        }catch(error){
            console.log(error)
        }
    } 
  return ( 
   <section className='my-resumes'>
     <h2>My Resumes</h2>
     {resumes.length === 0 ? (
        <p> No Resumes found</p>
     ) : (  

       resumes.map((resum)=>(
        <div key={resum._id} className='resume-card'>
          <h3>{resum.profession}</h3>
          <p>
            Created :
            {" "}
            {new Date(resum.createdAt).toLocaleDateString()}
          </p>
          <div className='resume-actions'>
            <button onClick={()=>navigate(`/resume-details/${resum._id}`)}>View</button>
            <button onClick={()=>navigate(`/edit-resume/${resum._id}`)}>Edit</button>
            <button onClick={()=>handleDelete(resum._id)}> Delete</button>
          </div>
        </div>
        
       ))
     )}
   </section>
  )
}

export default MyResumes