const express = require("express")
const router = express.Router()
const authMiddleware = require("../middlewares/authMiddleware")
const {register , login , getRegister ,getMe ,changePassword ,forgotPassword 
    ,resetPassword,deleteUser
} = require("../contrallers/authContraller")

router.post("/register", register)
router.post("/login", login)
router.get("/", authMiddleware  , getRegister )
router.get("/me" , authMiddleware, getMe )
router.put("/change-password" , authMiddleware,changePassword)
router.post("/forgot-password",authMiddleware, forgotPassword)
router.put("/reset-password/:token" ,  resetPassword)
router.delete("/delete-user" ,  deleteUser)
module.exports=router