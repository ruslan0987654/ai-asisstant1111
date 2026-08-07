const jwt = require("jsonwebtoken")
async function authMiddleware(req , res , next) {
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({
                succes :false,
                message : " no token"
            })
        }
        const token = authHeader.split(" ")[1]
        const decode = jwt.verify(
            token,
            process.env.JWT_SECRET
        )
        req.user= decode
        next()
    }catch(error){
    return res.status(500).json({
        success : true,
        message :error.message
    })
    console.log(error)
}
}
module.exports=authMiddleware