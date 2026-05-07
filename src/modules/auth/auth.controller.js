import { Router } from "express";
import * as AS from "./auth.service.js";
import { responseFormatter } from "../../middlewares/response-formatter.middleware.js";
import signupSchema from "../../../validators/auth/signup.schema.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import loginSchmea from "../../../validators/auth/login.schema.js";
import { authenticate } from './../../middlewares/authentication-middleware.js';

export const authRouter = Router();

authRouter.post(
  "/signup",
  validateRequest(signupSchema),
  responseFormatter(async (req, res) => {
    await AS.signUpService(req.body);
    return { status: 201, message: "user signed up successfully" };
  }),
);

authRouter.post(
  "/login",
  validateRequest(loginSchmea),
  responseFormatter(async (req, res) => {
    const data = await AS.loginService(req.body);
    return { status: 200, message: "user logged in successfully", data };
  }),
);
authRouter.get(
  "/refresh-token",
  responseFormatter(async (req, res) => {
    const data = await AS.refreshTokenService(req.headers);
    return { status: 200, message: "token refreshed", data };
  }),
);
authRouter.post(
  "/google",
  responseFormatter(async (req, res) => {
    const data = await AS.registerWithGoogle(req.headers);
    return {
      status: data.status || 200,
      data,
      message: "user logged in successfully",
    };
  }),
);

authRouter.post("/logout",authenticate,responseFormatter(async(req,res)=>{
const data=await AS.logOutService(req.user,req.headers.token,req.headers.refreshtoken)

return {status:200,message:"user logged out successfully",data}
}))

authRouter.put("/verifyEmail",responseFormatter(async(req,res)=>{
  const data=await AS.verifyEmailService(req.body);
  return {status:200,  message:"Email verified successfully"}
}))