const express = require("express")
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware")
const {generateResume , getMyResumes, updateResume , deleteResume , getresumeById}= require("../contrallers/resumeContrallers")
router.post("/",authMiddleware, generateResume)
router.get("/" , authMiddleware, getMyResumes)
router.get("/:id" , authMiddleware , getresumeById)
router.put("/:id", authMiddleware , updateResume)
router.delete("/:id" , authMiddleware, deleteResume)
module.exports= router 