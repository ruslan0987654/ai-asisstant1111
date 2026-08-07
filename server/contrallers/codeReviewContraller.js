 const CodeReview = require("../models/CodeReview")
 const {generateCodeWithAi} = require('../services/geminiApi')
async function  generateCodeReview(req , res) {
    try{
       const respon = await generateCodeWithAi(req.body)
   
       const newCodeReview = new CodeReview({
         user:req.user.id,
         codeRespon : respon
       })
       await newCodeReview.save() 
       res.json({
        success : true ,
        message : "codeReview works",
        codeRespon : respon
       })
    }catch(error){
             console.error(error);
    res.status(500).json({
        success: false,
        message: error.message
    });
    }
}
async function getCodeReview(req,res) {
    try{
        const codeReview = await CodeReview.find({
            user: req.user.id
        })
        res.json({
            success :true,
            codeReview
        })
    }catch(error){
        res.status(500).json({
        message:"Server error"
    })
    }
     
}

module.exports ={
    generateCodeReview , getCodeReview ,
}