import  { useEffect, useState } from 'react'
import { getResumeById , updateResume} from '../services/resumeServices'
import { useParams } from 'react-router-dom'

function EditResume() {
    const {id} = useParams()
    const [profession , setProfession] = useState("")
    const [content , setContent] = useState("")
    useEffect(()=>{
        async function fetchResumes() {
            const data = await getResumeById(id);
            setProfession(data.resume.profession)
            setContent(data.resume.aiResume)
        }
        fetchResumes()
    },[id])
    async function handleSubmit(e) {
        e.preventDefault();
        try{
            await updateResume(id,{
                profession,
                aiResume : content
            })
            alert("Resume updated successfully")
        }catch(error){
            console.log(error)
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>

    <input
        type="text"
        value={profession}
        onChange={(e) =>
            setProfession(e.target.value)
        }
    />

    <textarea
        value={content}
        onChange={(e) =>
            setContent(e.target.value)
        }
    />

    <button type="submit">
        Save Changes
    </button>

</form>
    </div>
  )
}

export default EditResume