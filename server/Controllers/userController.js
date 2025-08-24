import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from "../Models/userModel.js";

export const getUserData = async (req, res)=>{
try {
    
    const userId = req.user.id;
        
        if(!userId) {
            return res.status(400).json({
                success: false, 
                message: "User ID is required"
            });
        }
            
        const user = await userModel.findById(userId);
                if(!user) {
                    return res.status(404).json({
                        success: false, 
                        message: "User not found"
                    });
                }

                res.json({
                    success:true,
                    message:"User Data has been successfully returned",
                    userData : {
                        name: user.name,
                        isAccountVerified : user.isAccountVerified
                    }
                })
    
       } catch (error) {
         res.json({
        success: false,
        message:error.message
    });
}
}
