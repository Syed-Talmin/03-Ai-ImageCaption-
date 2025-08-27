const jwt = require("jsonwebtoken");

const authMiddleware = (req , res , next) => {
    const token = req.cookies?.token;
    
    
    if(!token) return res.redirect("/auth/login");

        const decode =  jwt.verify(token,process.env.JWT_SECRET,)
        if(!decode) return res.redirect("/auth/login");
        req.user = decode;
        next();
}

module.exports = authMiddleware