const Interview = require("../models/Interview")
const { generateInterviewAi}= require('../services/geminiApi')
async function generateInterview(req, res) {
    try{
        const result = await generateInterviewAi(req.body)
        const newInterview = new Interview({
              user:req.user.id,
              role: req.body.role,
               level: req.body.level,
              questions : result
        }) 
        await newInterview.save()
    

        return res.json({
            success :true,
            message:" Interview works",
            questions: result
        })
    }catch(error){
    console.error(error)
    if(error.status===429){
        return res.status(429).json({
           success:false,
           message : "AI limit reached.Please try again in a few seconds" 
        })
    }
   
   }
    
}
async function getMyInterview(req, res) {
   try{
     const interview = await Interview.find({
        user:req.user.id
    })
        res.json({
            success :true, 
            interview
        })
   }catch(error){
        console.error(error);
    res.status(500).json({
        message:"Server error"
    })
   }
}
async function deleteInterview(req,res) {
    const {id} = req.params;
    const interview = Interview.findById(id)
    if(!interview){
      return res.status(404).json({
            message : "Interview not found"
        })
    }
    await interview.deleteOne();
    res.json({
         message : "Delete successfully",
        success : true,

    })
}
module.exports={
    generateInterview, getMyInterview , deleteInterview
}