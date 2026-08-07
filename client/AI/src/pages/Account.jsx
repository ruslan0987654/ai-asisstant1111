import { useEffect, useState } from "react";
import { getMe ,clearUser} from "../services/userServices";
import { useNavigate } from "react-router-dom";
import '../css/account.css'                     

function Account() {
  const navigate = useNavigate()
 
  const [user, setUser] = useState(null);
  async function deleteUserMongo(e) {
   e.preventDefault()
    const data = await getMe();
     const email = data.user.email;
      const token = localStorage.getItem("token")
    localStorage.removeItem("token")
    const respon= await clearUser(email)
    console.log(respon.message)
     navigate("/login")
  }
  function deleteUser(){
    const token = localStorage.getItem("token")
    localStorage.removeItem("token")
    navigate("/login")
  }
 
  useEffect(() => {

    async function fetchUser() {

      const data = await getMe();
      console.log(data)
      setUser(data.user);

    }

    fetchUser();

  }, []);

  return (

   <div className="account-container">

   <div className="account-card">

      <h1>My Account</h1>

      <div className="account-info">

         <label>Name</label>
         <p>{user?.name}</p>

      </div>

      <div className="account-info">

         <label>Email</label>
         <p>{user?.email}</p> 

      </div>

      <div className="account-info">

         <label>Password</label>
         <p>****</p>

      </div>
 
      <div className="account-actions">

       

         <button onClick={()=>navigate("/change-password")} className="btn1" >Change Password</button>

         <button onClick={deleteUser}className="btn2">Logout</button>
         <button className="btn3" onClick={deleteUserMongo}>Delete Account</button>

      </div>

   </div>

</div>

  );
}

export default Account;