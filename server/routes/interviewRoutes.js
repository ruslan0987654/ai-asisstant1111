const express = require("express")
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware")
const {generateInterview, getMyInterview ,deleteInterview} = require("../contrallers/interviewContraller")

router.post("/", authMiddleware, generateInterview);
router.get("/" , authMiddleware,getMyInterview )
router.delete("/:id",authMiddleware,deleteInterview)

module.exports= router 