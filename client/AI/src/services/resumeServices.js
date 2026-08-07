const API_URL="https://ai-asisstant-app.onrender.com/api/resume";
export async function getMyResumes() {
    const token = localStorage.getItem("token");
    const respon = await fetch(API_URL, {
        headers:{
            Authorization : `Bearer ${token}` 
        }
    })
    return respon.json()
} 

export async function getResumeById(id) {
    const token = localStorage.getItem("token")
    const respon = await fetch(`${API_URL}/${id}`,{
          headers:{
            Authorization : `Bearer ${token}`
        }
    })
    return respon.json()
}

export async function deleteResume(id){

const token = localStorage.getItem("token")
       const respon = await fetch(`${API_URL}/${id}`,{
          method:"DELETE",
          headers:{
            Authorization : `Bearer ${token}`
        }
    })
    return respon.json()
}

export async function updateResume(id,resumeData) {
    const token = localStorage.getItem("token")
    const respon = await fetch(`${API_URL}/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":" application/json",
            Authorization : `Bearer ${token}`
        },
        body:JSON.stringify(
            resumeData
        )
    })
    return respon.json()
}