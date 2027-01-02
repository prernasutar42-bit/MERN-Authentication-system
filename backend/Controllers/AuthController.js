import 'dotenv/config'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import UserModel  from '../Models/user.js';
import transporter from '../config/nodemailer.js';


export const signup = async (req,res)=>{

    try{
        const {name,email,password} = req.body;
        const user = await UserModel.findOne({email});
        if(user){
            return res.status(409)
            .json({message: `User already exists , you can login`,success: false});

        }
        const userModel = new UserModel({name , email , password});
        userModel.password = await bcrypt.hash(password,10);
        await userModel.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Welcome To Authentication system',
            text: `Welcome ${name} to Auhentication System. Your account has been created with your email id : ${email}`

        }
        await transporter.sendMail(mailOptions);


        res.status(201)
        .json({message: `User signed up successfully`,success: true});

    }catch(err){
    console.error("Signup Error:", err);

    return res.status(500).json({
        message: "Internal Server Error",
        success: false
    });
}
}

 export const login = async (req,res)=>{

    try{
        const {email,password} = req.body;
        const user = await UserModel.findOne({email});
        const errMsg = 'Auth failed email or password is Wrong';
        if(!user){
            return res.status(403)
            .json({message: errMsg,success: false});

        }
        const isPassEqual = await bcrypt.compare(password,user.password);
        if(!isPassEqual){
            return res.status(403)
            .json({message: errMsg,success: false});
        }
        const jwtToken = jwt.sign(
            {email: user.email , _id: user._id},
            process.env.JWT_SECRET,
            { expiresIn : '24h'}
        )

        res.status(200)
        .json({message: `User logged in successfully`,
            success: true,
            jwttoken: jwtToken,
            email: user.email,
            name: user.name
        });

    }catch(err){
    console.error("Signup Error:", err);

    return res.status(500).json({
        message: "Internal Server Error",
        success: false
    });
}
}



export const sendVerifyOtp = async (req , res)=>{
    try{
        const {userId} = req.body;
        const user = await userModel.findById(userId);
        if(user.isAccountVerified){
            return res.json({success: false, message : "Account Already verified"})
        }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    user.verifyOtp = otp;
    user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();

    }catch(err){
    console.error("verification  Error:", err);

    return res.status(500).json({
        message: "Internal Server Error",
        success: false
    });
    }
}