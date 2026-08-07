
const {generateResumeWithAi}= require('../services/geminiApi')
/* const User = require("../models/User")
const user = new User({
    name, 
    email,
    password
}) */
const Resume = require("../models/Resume") 
const generateResume =async(req,res)=>{
   try{
    const result = await generateResumeWithAi(req.body);
    const newResume = new Resume({
       user:req.user.id,
       profession:req.body.profession,
        aiResume:result
    })
    await newResume.save()
    res.json({
        success:true,
        resume:result
    })
   }catch(error){
    console.error(error)
    if(error.status===429){
        return res.status(429).json({
           success:false,
           message : "AI limit reached.Please try again in a few seconds" 
        })
    }
    /* res.status(500).json({
        success:false,
        message:"Ai error"
    }) */
   } 
}
async function getMyResumes(req , res) {
    try{
        const resumes = await Resume.find({
          user : req.user.id,
        })
          
        res.json({
            success :true,
            resumes
        })
        
}catch(error){
        console.error(error);
    res.status(500).json({
        message:"Server error"
    })
}
}
async function updateResume(req,res) {
    try{
      const {id} = req.params;
      const resume = await Resume.findById(id)
      if(!resume){
        return res.status(404).json({
            message : "Resume not found"
        })
      }
      if(resume.user.toString() !== req.user.id){
        return res.status(403).json({
            success:false,
            message :" You are not authorized to update this resume"
        })
      }
      resume.profession= req.body.profession || resume.profession
      resume.aiResume = req.body.aiResume || resume.aiResume
      await resume.save()
    }catch(error){
        return res.status(500).json({
            success: false,
            message : "Server Erro"
        })
    }
}
async function deleteResume(req,res) {
    try{
     const {id} = req.params
     const resume = await Resume.findById(id)
     if(!resume){
        return res.status(404).json({
            message : "Resume not found"
        })
      }
      if(resume.user.toString() !== req.user.id){
        return res.status(403).json({
            success : false,
            message : " You are not authoried to delete this resume"
        })
      }
      await resume.deleteOne();
      res.json({
        message : "Delete successfully",
        success : true
      })

    }catch(error){
        return res.status(500).json({
            message:"Server error"
        })
    }
}
async function getresumeById(req , res) {
    try{
        const {id}= req.params
        const resume = await Resume.findById(id)
        if(!resume){
            return res.status(404).json({
                success:false,
                message:"Resume not found"
            })
        }
        if(resume.user.toString() !== req.user.id){
            return res.status(403).json({
                success:false ,
                message:"Not authorized"
            })
        }
        return res.json({
            success : true,
            resume
        })
    }catch(error){
        return res.status(500).json({
            success : false , message : "Server error"
        })
    }
}
module.exports={
        generateResume,getMyResumes, updateResume, deleteResume , getresumeById
    }