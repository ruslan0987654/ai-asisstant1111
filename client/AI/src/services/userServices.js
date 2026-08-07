export async function getMe() {
  const token = localStorage.getItem("token");

  const response = await fetch("https://ai-asisstant-app.onrender.com/api/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  return data;
} 

export async function forgotPassword(email) {
  const token = localStorage.getItem("token")
  const respon = await fetch("https://ai-asisstant-app.onrender.com/api/users/forgot-password",{
    method:"POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type":"application/json"
    },
    body:JSON.stringify({email})
  })
  return respon.json()
}
export async function resetPassword(token , passwordData) {

  const respon = await fetch(`https://ai-asisstant-app.onrender.com/api/users/reset-password/${token}`,{
    method:"PUT",
     headers: {
     
      "Content-Type":"application/json"
    },
    body:JSON.stringify({newPassword:passwordData.newPassword})
  })
  return respon.json();
}
export async function clearUser(email) {
  const respon = await fetch("https://ai-asisstant-app.onrender.com/api/users/delete-user",{
    method:"DELETE",
     body:JSON.stringify({email}),
     headers: {
  "Content-Type": "application/json"
}
  })
  return respon.json()
}