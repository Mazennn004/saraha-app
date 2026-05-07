import  jwt  from "jsonwebtoken"
import { BadRequestException } from "../Error/error-exceptions.js"



export const generateToken=(payload, key,expiry)=>{
    return jwt.sign(payload,key,{expiresIn:expiry,jwtid:`${Date.now()}`})
}
export const verifyToken=(token,key)=>{
    try{
   return  jwt.verify(token,key)
    }catch(err){
        throw new BadRequestException(err?.message || "invalid token")
    }
}