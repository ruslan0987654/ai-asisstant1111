const API_URL = "https://ai-asisstant-app.onrender.com/api/interview"

export async function generateInterview(interviewData) {
    const token = localStorage.getItem("token")
    const respon = await fetch(API_URL,{
        method:"POST",
    
             headers:{
                "Content-Type":" application/json",
                 Authorization : `Bearer ${token}`
        },
        body:JSON.stringify(interviewData)
        
    }) 
    return respon.json() 
}
export async function getMyInterview() {
     const token = localStorage.getItem("token");
    const respon = await fetch(API_URL, {
        headers:{
            Authorization : `Bearer ${token}`
        }
    })
    return respon.json()
}
export async function deleteInterview(id) {
    const token = localStorage.getItem("token")
    const respon = await fetch(`${API_URL}/${id}`,{
        method:"DELETE",
        headers:{
             Authorization : `Bearer ${token}`
        }
    })
    return respon.json()
}