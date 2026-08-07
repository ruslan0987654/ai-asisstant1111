 import { useState } from "react";
 import { generateInterview } from "../services/interviewServices";
 import { useNavigate } from 'react-router-dom'
 import '../css/interview.css'
 
function Interview() {
    const navigate = useNavigate()
    const [role,setRole] = useState("");
    const [level,setLevel] = useState("");
    const [count,setCount] = useState(10);
    const[questions, setQuestions]=useState([]);
    const[loading,setLoading]=useState(false);
    async function handleSubmit(e) {
        e.preventDefault() 
        try{
                  setLoading(true);
            const interviewData ={
                role, 
                level, 
                count
            }
            const data = await generateInterview(interviewData);
            console.log(data)
         setQuestions(data.questions.split("\n\n"));
        }catch(error){
            console.log(error)
        }finally{
            setLoading(false)
            setLevel("")
            setCount("")
            setRole("")
        }
    }

    return (

        <div className="interview-container">

      {/* Sol tərəf */}
      <div className="form-section">

        <h2>Interview <span>Coach</span></h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          /> 
 
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">Select Level</option>
            <option value="Junior">Junior</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
          </select>
 
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(e.target.value)}
          />

          <button type="submit">
            {loading ? "Generating..." : "Generate Questions"}
          </button>

        </form>

        <button
          className="history-btn"
          onClick={() => navigate("/my-interview")}
        >
          My Resumes
        </button>

      </div>

      {/* Sağ tərəf */}
      <div className="result-section">

        <h2>Interview Questions</h2>
      {/*   {loading && <p>Loading...</p>}
        { !loading  && setQuestions} */}
       {/*   {message && <p>{message}</p>} */}

        {loading && <p>Loading...</p>}

        {!loading && questions.length === 0 && (
          <p>No questions generated yet.</p>
        )}

        {!loading &&
          questions.map((question, index) => (
            <div className="question-card" key={index}>
              <h3>Question {index + 1}</h3>
              <p>{question}</p>
            </div>
          ))}
      </div>

    </div>
  );

    
}

export default Interview;