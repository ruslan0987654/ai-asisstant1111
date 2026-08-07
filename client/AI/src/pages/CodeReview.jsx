import { useState } from "react";
import "../css/codeview.css";
import { generateCodeReview } from "../services/codeReviewServices";
function CodeReview() {
  const [code, setCode] = useState([]);
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState("");
    const [count, setCount] = useState(15);


  async function handleSubmit() {
    setLoading(true) 
    setCount(15);
      let number = 15;

  const interval = setInterval(() => {
    number--;

    setCount(number);

    if (number <= 0) {
      clearInterval(interval);
    }
  }, 1000);
    try{
          
       const codeData = {
      code,
    }

    const data = await generateCodeReview(codeData)
       clearInterval(interval);
    setReview(data.codeRespon)
   
  
    }catch(error){
         clearInterval(interval);
    console.log(error)
    }finally{
      setLoading(false)
      setCode("")
    }
    
  }
   

  return (
    <div className="code-review-container">
      <div className="left-panel">
        <h2>Paste <span> Your Code </span></h2>

        <textarea
          placeholder="Paste your code here..."
          className="code-input"
          value={code}
          onChange={((e)=>setCode(e.target.value))}
        ></textarea>

        <button onClick={handleSubmit} className="review-btn">
          Code Review
        </button>
      </div>

      <div className="right-panel">
        <h2>AI Review</h2>

        <div className="review-result">
          {loading ? (
    <p>Analyzing your code... {count}s</p>
  ) : review ? (
    <div>{review}</div>
  ) : (
    <p>AI feedback will appear here...</p>
  )}
        </div>
      </div>
    </div>
  );
}

export default CodeReview;