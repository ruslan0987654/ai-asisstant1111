const API_URL = "https://ai-asisstant-app.onrender.com/api/codereview"

export async function generateCodeReview(codeData) {
    const token = localStorage.getItem("token")
    const respon = await fetch(API_URL,{
        method:"POST",
        headers:{
               "Content-Type": "application/json",
              Authorization : `Bearer ${token}`
        },
        body:JSON.stringify(codeData)
    })
    return respon.json()
}
export async function getCodeReview() {
    const token = localStorage.getItem("token")
    const respon = await fetch(API_URL,{
         headers:{
            Authorization : `Bearer ${token}`
        }
    })
    return respon.json();
}