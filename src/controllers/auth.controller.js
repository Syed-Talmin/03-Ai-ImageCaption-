const bcrypt = require("bcrypt");
const UserModel = require("../models/user.model");
const jwt = require("jsonwebtoken");


const registerController = async (req , res ) => {
    const {username , email , password} = req.body;


    try {
          const isUserExist = await UserModel.findOne({
      $or: [
        { email: email },
        { username: username }
      ]
    });

    
    if (isUserExist) {
        return res.status(400).json({
            message: "User Already exist with this email or username"
        })
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const user = await UserModel.create({
        username,
        email,
        password: hashedPassword
    })
    
    
    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'2d'})
    res.cookie("token",token)

    res.status(201).json({
        message: "Account is Created Succesfully",
        user
    })


    } catch (error) {
        throw new error(error)
    }
 
}
const loginController = async (req , res) => {
    
    const {identifier , password}= req.body;

    try {
       const user =  await UserModel.findOne({
            $or:[
                {email:identifier},
                {username:identifier}
            ]
        }).select("+password");
        
        if (!user) {
            return res.status(401).json({
                message:"invalid username/email or password"
            })
        }

        const isPasswordValid = await bcrypt.compare(password,user.password)

        if (!isPasswordValid) {
             return res.status(400).json({
                message:"invalid username/email or password"
            })
        }

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'2d'})

        res.cookie("token",token)

        res.redirect("/")
        
    } catch (error) {
        throw new Error(error);
    }

}
const logoutController = (req , res) => {
    res.clearCookie("token")
    res.redirect("/")
}

module.exports = {
    registerController,
    loginController,
    logoutController
}
