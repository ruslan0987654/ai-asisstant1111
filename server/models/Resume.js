const mongoose = require("mongoose")
const resumeSchema = new mongoose.Schema({
    user:{
    type : mongoose.Schema.Types.ObjectId,
    ref:"User",
    required: true
    },
  
    profession:{
        type:String,
        required :true
    },
     
    aiResume:{
        type :String,
        required :true
    }, 
},
{  timestamps :true
   
    
})
module.exports=mongoose.model("Resume",resumeSchema)
