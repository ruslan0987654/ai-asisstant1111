const express = require("express")
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware")
const {generateCodeReview , getCodeReview} = require("../contrallers/codeReviewContraller")


router.post("/", authMiddleware, generateCodeReview);
router.get("/", authMiddleware,getCodeReview)
module.exports = router