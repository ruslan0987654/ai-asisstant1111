const User = require("../models/User")
const bcrypt = require("bcrypt")
const crypto = require("crypto")
const jwt = require("jsonwebtoken");
/* const { default: ForgotPassword } = require("../../client/AI/src/pages/ForgotPassword"); */
async function register(req , res) {
    try{
        const {name,email,password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success :false, 
                message:"User already exists" 
            })
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        const user = new User({
            name, 
            email,
            password : hashedPassword
        })
        await user.save();
        const token = jwt.sign(
        {
        id: user._id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"30d",
        }
    )
        res.status(201).json({
            message : "User registered successfully",
            success :true,
            token
            
        })
    }catch(error){
        res.status(500).json({
            message:"server error"
        })
    }
}
async function getRegister(req,res) {
     try{
          const user = await User.findById(req.user.id).select("-password");
           res.json({
               success :true,
               user
           })
       }catch(error){
           res.status(500).json({
           message:"Server error"
       })
       }
}
async function login(req, res){
 try{
    const {email, password} = req.body
    const user = await User.findOne({email})
    if(!user){
        return res.status(404).json({
            success : false,
            message : "User not found"
        })
    }
    const isMatch = await bcrypt.compare(password , user.password);
 
    if(!isMatch){
        return res.status(404).json({
            success:false , 
            message:"Invalid credentilas"
        })
    }
       const token = jwt.sign(
        {
        id: user._id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"30d",
        }
    )
    res.json({
        message :"Login route working",
        success : true,
        token,
        user:{
            id: user._id,
            name:user.name,
            email:user.email
        }
    })
 }catch(error){
    console.log(error)
   res.json({
     succes : false,
    message : "Server Error"
   })
 }
}

async function getMe(req,res) {
    try{
      const user = await User.findById(req.user.id).select("-password");
      res.status(200).json({
        success : true,
        user 
      })
    }catch(error){
    res.status(500).json({
        success : false,
        message : "Server error"
    })
    }
}
async function changePassword(req,res) {
    try{
            const {currentPassword,
            newPassword,
        } = req.body
        const user = await User.findById(req.user.id);
        const isMatch = await bcrypt.compare(currentPassword, user.password)
        if(!isMatch){
            return res.status(400).json({
                success : false,
                message : "Current password is incorrect"
            })
        
        }
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword,salt);
        await user.save();
        res.json({
            success:true,
            message:"Password update succesfully"
        })   
    }catch(error){
        console.log(error)
   res.status(500).json({
     succes : false,
    message : "Server Error"
   })
    }
}
async function forgotPassword(req,res) {
    const {email} = req.body
    const user = await User.findOne({email})
    if(!user){
        return res.status(404).json({
            success:false,
            message:"User not fount"
        })
    }
    const token = crypto.randomBytes(32).toString("hex")
    user.resetPasswordToken= token;
    user.resetPasswordExpire =Date.now()+10 * 60 * 1000;
    await user.save()
    res.json({
        success : true,
        token
    })
    
}
async function resetPassword(req,res) {
    const {token} = req.params;
    const {newPassword} = req.body
    const user =await User.findOne({
        resetPasswordToken:token,
        resetPasswordExpire:{
            $gt:Date.now()
        }
    })
    if(!user){
        return res.status(400).json({
            success:false,
            message : "Invalid or expired token"
        })
    }
    const salt =await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword,salt);
    user.resetPasswordToken=undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    res.json({
        success:true,
        message :"Password reset successfully"
    })
}
async function deleteUser(req,res) {

     try {
    const { email } = req.body;

    await User.deleteOne({ email });

    res.json({
      success: true,
      message: "User deleted."
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }

}
module.exports={
    register,
    login, getRegister , getMe,changePassword , forgotPassword , resetPassword,deleteUser
}