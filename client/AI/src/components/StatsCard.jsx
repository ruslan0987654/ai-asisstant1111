import '../css/StatsCard.css'


function StatsCard({title,value}) {
 const cardClass =
    title === "Resume"
      ? "blue"
      : title === "Interviews"
      ? "red"
      : "green";
  return (
    <div className={`stats-card ${cardClass}`}>
       <div>
         <h3>{title}</h3>
        <h1>{value}</h1>
       </div>
     
    </div>
  )
} 

export default StatsCard 