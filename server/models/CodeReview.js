const mongoose = require("mongoose")
const schemaCodeReview = mongoose.Schema({
     user:{
            type : mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true
            },
      codeRespon : {
         required: true,
         type: String
      }   ,
       },
    {   
          timestamps:true   
})
module.exports = mongoose.model("CodeReview" , schemaCodeReview)