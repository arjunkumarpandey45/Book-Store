import User from "../Model/userModel.js";
import bcryptjs from "bcryptjs"
export const signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const user = await User.findOne({ email });
    if (user) {
   
      return res.status(400).json({ message: "Already Exists" });

    }
    const hashPass=await bcryptjs.hash(password,10)
    const createdUser = new User({
      fullName: fullName,
      email: email,
      password: hashPass,
    });
    await createdUser.save();
    res.status(200).json({ message: "USER ADDED", CurrUser:{
      fullName: createdUser.fullName,
_id:createdUser._id,
      email:createdUser.email,
     
    }});
  } catch (error) {
    if(error.res){
      
    }
  }
};
export const login=async(req,res)=>{
try {
  const {email,password}=req.body
  if(!email||!password){
    return res.status(400).json({message:"No Email and Password"})
  }
  const user= await User.findOne({email})
  if(!user){
    return res.status(400).json({message:"No previous Account fonded"})
  }
  const isMatchPass=await bcryptjs.compare(password,user.password)

  if(!isMatchPass){
return res.status(500).json({message:"Invalid Password"})
  }else{
    res.status(201).json({message:"User Logged in",user:{
      email:user.email,
      fullName:user.fullName,
      _id:user._id
    }})
  }
} catch (error) {
  console.log(error);
  
  res.status(500).json({message:"Internal Error"})
}
}