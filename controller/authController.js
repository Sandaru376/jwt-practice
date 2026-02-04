const User=require("../models/User")
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

//--------------------Register User------------------//

const registerUser=async(req,res)=>{
    const {email,password}=req.body;

    try {
        
        const userExists=await User.findOne({email});
    if(userExists){
        return res.status(400).json({message:"User already exists"});
    }

    const hashedPassword=await bcrypt.hash(password,10);

    const createUser=await User.create({
        email,
        password:hashedPassword
    });

    res.status(201).json({message:"User registered successfully"});


    } catch (error) {
        res.status(500).json({message:"Server Error"});
    }

}



//--------------------Login User-----------------------//

const loginUser=async(req,res)=>{
    const {email,password}=req.body;

    try {
        
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Email not found"});
        }

        const isMathch=await bcrypt.compare(password, user.password);
        if(!isMathch){
            return res.status(400).json({message:"Invalid password"});
        }

        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"1h"}

        );

        res.status(200).json({message:"Login successful", token});

    } catch (error) {
        res.status(500).json({message:"problem with create token "});
    }
}

module.exports={registerUser,loginUser};