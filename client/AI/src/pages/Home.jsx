 import React from 'react'
import Dashboard from '../components/Dashboard'
import DashboardHeader from '../components/DashboardHeader'
 import "../css/home.css"
import StatsCard from '../components/StatsCard'
import QuickAction from '../components/QuickAction'
import RecentActivity from '../components/RecentActivity'
/* import Suggestion from '../components/Suggestion' */
import Register from '../components/Register'
import { getMyResumes  } from '../services/resumeServices'
import { getMyInterview } from '../services/interviewServices'
import { useEffect ,useState} from 'react'
 import { getCodeReview } from '../services/codeReviewServices' 
 function Home() {
  const [resume, setResumes] = useState("");
  const [interview,setInterview]=useState("")
  const [review,setReview]=useState("") 
  const [loading, setLoading] = useState(false);
   useEffect(()=>{
    
     async function fetchResumes() {
  try {
    setLoading(true);

    const [data, data2, data3] = await Promise.all([
      getMyResumes(),
      getMyInterview(),
      getCodeReview(),
    ]);

    setResumes(data.resumes);
    setInterview(data2.interview);
    setReview(data3.codeReview);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}
       fetchResumes()
    },[]) 
    
   return (
     <>
  
    
     <DashboardHeader/>
    <div className="quick-header">
  <div>
    <h2>🚀 Quick  <span style={{ color: "#7c3aed" }}> Actions</span></h2>
    <h3>Choose what you want to do today</h3>
  </div>
</div>
     <div className='quick-container'>
       <QuickAction title="Resume Builder" 
     description="Create a prosessional ATS resume." 
     buttonText="Create Resume"
     link="/resume"/>
     <QuickAction title="Interview Coach" 
     description="Practice techical interviews." 
      buttonText="Start Interview"
     link="/interview"/>
     <QuickAction title="Code Review" 
     description="Review your code using Ai." 
      buttonText="Review Code"
     link="/code-review"/>
     </div>
     <div className="section-header">
     <div>
       <h2>📊 Your  <span style={{ color: "#7c3aed" }}> Statistics</span></h2>
   <p>Track your activity and progress.</p>
     </div>
</div>
      <div className='stats-container'>
        <StatsCard title="Resume"  value={loading ? "..." : resume?.length || 0}/>
        <StatsCard title="Interviews" value={loading ? "..." : interview?.length || 0}/>
        <StatsCard title="Code Review" value={loading ? "..." : review?.length || 0}/>
     </div>
     <RecentActivity/>
     {/* <Suggestion/> */}
     </>
   )
 }
 
 export default Home