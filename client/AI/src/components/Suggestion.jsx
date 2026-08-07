import React, { useEffect, useState } from 'react'
/* import "../css/suggestion.css" */
/* import {getSuggestion}  from "../services/suggestionServices" */
function Suggestion() {
 /*  const [suggestion , setSuggestion] = useState([]); */
/* useEffect(() => {
  async function fetchApi() {
    try {
      const CACHE_TIME = 24 * 60 * 60 * 1000; // 24 saat

      const saved = localStorage.getItem("suggestions");
      const savedTime = localStorage.getItem("suggestionsTime");

      // Əgər localStorage-da məlumat varsa və vaxtı keçməyibsə
      if (
        saved &&
        saved !== "undefined" &&
        saved !== "null" &&
        savedTime &&
        Date.now() - Number(savedTime) < CACHE_TIME
      ) {
        setSuggestion(JSON.parse(saved));
        return;
      }

      // Vaxtı keçibsə köhnə məlumatı sil
      localStorage.removeItem("suggestions");
      localStorage.removeItem("suggestionsTime");

      // Backend-dən yeni suggestion al
      const data = await getSuggestion();

      if (data.success && Array.isArray(data.respon)) {
        setSuggestion(data.respon);

        localStorage.setItem(
          "suggestions",
          JSON.stringify(data.respon)
        );

        localStorage.setItem(
          "suggestionsTime",
          Date.now().toString()
        );
      } else {
        setSuggestion([]);
      }
    } catch (error) {
      console.error("Suggestion Error:", error);

      // Səhv olduqda köhnə və ya yarımçıq məlumatı sil
      localStorage.removeItem("suggestions");
      localStorage.removeItem("suggestionsTime");

      setSuggestion([]);
    }
  }

  fetchApi();
}, []); */
  return (
   
   {/* <section className="ai-suggestion">
  <h2>AI Suggestion</h2>

  {suggestion.map((item, index) => (
    <p key={index}>{item}</p>
  ))}
</section> */}
  )
}

export default Suggestion