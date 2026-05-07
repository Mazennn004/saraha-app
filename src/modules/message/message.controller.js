import { Router } from "express";
import * as MS from "./message.service.js";
import { responseFormatter } from './../../middlewares/response-formatter.middleware.js';
import { authenticate } from "../../middlewares/authentication-middleware.js";


export const messageRouter=Router();

messageRouter.post("/sendAnonymousMessage",responseFormatter(async (req,res)=>{
    const data=await MS.sendAnonymousMessage(req.body); 
    return {status:200,message:data}
}))
messageRouter.get("/user-messages",authenticate,responseFormatter(async(req,res)=>{
    const data=await MS.getLoggedInUserMessages(req.user,req.query);
    return {status:200,data}
}))