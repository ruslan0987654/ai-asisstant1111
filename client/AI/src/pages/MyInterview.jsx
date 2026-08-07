import React, { useEffect, useState } from 'react'
import { getMyInterview ,deleteInterview } from '../services/interviewServices'
import { useNavigate } from 'react-router-dom';
import '../css/myinterview.css'
function MyInterview() {
  const navigate = useNavigate();
    const [interview,setInterview] = useState([]);
    useEffect(()=>{
      async function fetchInterviews() {
       try{
         const data = await getMyInterview();
         setInterview(data.interview)
       }catch(error){
        console.log(error)
       }
      } 
      fetchInterviews()
    },[]) 
    async function handleSubmit(id) {
      try{
       const data = await deleteInterview(id);
       setInterview(interview.filter((item)=>item._id !== id))

      }catch(error){
        
      }
    }  
  return (
    <>
    <div className='none'>
        {interview.length === 0 && (
        <div className='none-interview'>  
          <h1>No interviews found.</h1>
          <button onClick={()=>navigate("/interview")}>  Back</button>
        </div>
      )}
       </div>
     
    <div className="interview-history">
      {/*  <div className='none'>
        {interview.length === 0 && (
        <div className='none-interview'>  
          <h1>No interviews found.</h1>
          <button onClick={()=>navigate("/interview")}>  Generate Interview</button>
        </div>
      )}
       </div> */}
      {interview.map((item) => (
        <div className="history-card" key={item._id}>

          <div className="card-header">
            <div><h2>{item.role}</h2>
            <span>{item.level}</span>
            </div>

             <div className='header-btn'><button onClick={()=>handleSubmit(item._id)}>Delete</button></div>
          </div>
          

          <div className="card-content">

            {typeof item.questions === "string" ? (
              item.questions
                .split("\n\n")
                .map((question, index) => (
                  <p key={index}>{question}</p>
                ))
            ) : (
              item.questions?.map((question, index) => (
                <p key={index}>{question}</p>
              ))
            )}

          </div>

        </div>
      ))}

    </div>
    </>
  )
}

export default MyInterview