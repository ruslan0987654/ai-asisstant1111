const express = require("express")
const cors = require("cors")
require("dotenv").config();
const resumeRoutes = require("./routes/resumeRoutes")
const interviewRoutes = require("./routes/interviewRoutes") 
const authRoutes = require("./routes/authRoutes")
const codeReviewRoutes = require("./routes/codeReviewRoutes")
/* const userRoutes = require("./routes/userRoutes") */
/* const suggestionRoutes = require("./routes/suggestionRoutes") */
const connectDb = require("./config/db")
 const app = express();
 app.use(cors());
 app.use(express.json());
app.get("/",(req,res)=>{
    res.send("server is runing") 
})

app.use("/api/users", authRoutes)
app.use("/api/resume", resumeRoutes)
app.use("/api/interview", interviewRoutes)
app.use("/api/codereview" , codeReviewRoutes)
/* app.use("/api/me" , userRoutes) */
/* app.use("/api/suggestion" , suggestionRoutes) */
const PORT = process.env.PORT || 5000;
connectDb()
app.listen(PORT,()=>{
    console.log(`server started at ${PORT}`)
})