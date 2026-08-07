const API_URL = "https://ai-asisstant-app.onrender.com/api/users"
export async function registerUser(userData) {
    const response = await fetch(`${API_URL}/register`,{
        method:"POST",
        headers:{
            "Content-Type" :"application/json",
        },
        body:JSON.stringify(userData)
    })
    return response.json();  
}
export async function loginUser(userData) {
  
    const response = await fetch(`${API_URL}/login`,{
        method:"POST",
        headers:{
            "Content-Type" :"application/json",
        },
        body:JSON.stringify(userData)
    })
    return response.json(); 
}

export async function getRegister() {
      const token =localStorage.getItem("token")
    const response = await fetch(API_URL,{
         headers:{
            Authorization : `Bearer ${token}`
        }
    })
    return response.json();
}

export async function changepassword(passwordData) {
    const token = localStorage.getItem("token");
    const respon = await fetch(`${API_URL}/change-password`,{
        method:"PUT",
        headers:{
            Authorization : `Bearer ${token}`,
             "Content-Type" :"application/json"
        },
        body:JSON.stringify(passwordData)
    })
      
    return respon.json()
}