import { useState } from "react";
import "../css/resumeForm.css";
import { useNavigate } from "react-router-dom";

function ResumeForm({setGeneratedResume,setLoading,setMessage, loading}) {
  const navigate = useNavigate();
   async function handleSubmit(e){
        e.preventDefault()
        const resumeData= {
            name,
            profession,
            skills,
            experience,
            projects, 
            education
        }
        try{
             setLoading(true)
           const token = localStorage.getItem("token") 
        
         
          const response = await fetch("http://localhost:5000/api/resume",{
            method:"POST",
            headers:
            {
                "Content-Type":"application/json",
                 Authorization : `Bearer ${token}` 
            },
            body :JSON.stringify(resumeData)
          })
          const data = await response.json();
          if(!response.ok){
            setMessage(data.message)
            return
          }
          setGeneratedResume(data.resume)
          setMessage("")
          
        }catch(error){
            console.log(error)
            
        }finally{
          setLoading(false)
          setName("")
          setExperience("")
          setEducation("")
          setProfession("")
          setProjects("")
          setSkills("")
          
        }
        
   }
    const [name , setName] =useState("")
    const [profession , setProfession] = useState("")
    const [skills , setSkills] = useState("")
    const [experience, setExperience] = useState("");
    const [projects, setProjects] = useState("");
    const [education, setEducation] = useState("");
   

  return (
    <section className="resume-form">

      <h2>Resume <span>Builder</span></h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Profession"
        value={profession}
        onChange={(e)=>setProfession(e.target.value)}
      />

      <textarea
        placeholder="Skills"
        value={skills}
        onChange={(e)=>setSkills(e.target.value)}
      ></textarea>

      <textarea
        placeholder="Experience"
        value={experience}
         onChange={(e)=>setExperience(e.target.value)}
      ></textarea>

      <textarea
        placeholder="Projects"
        value={projects}
         onChange={(e)=>setProjects(e.target.value)}
      ></textarea> 

      <textarea
        placeholder="Education"
        value={education}
         onChange={(e)=>setEducation(e.target.value)}
      ></textarea>

      <button  onClick={handleSubmit} > 
        {loading ? "Generating..." : "Generate Questions"}
      </button>
      <button onClick={()=>navigate("/my-resumes")}>
        CVleri gor
      </button>
    

    </section>
  );
}

export default ResumeForm;