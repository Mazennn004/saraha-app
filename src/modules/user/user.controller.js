import { Router } from "express";
import { responseFormatter } from "./../../middlewares/response-formatter.middleware.js";
import * as US from "./user.service.js";
import { authenticate } from "../../middlewares/authentication-middleware.js";
import multerrLocal from "../../middlewares/multer.middleware.js";
import mongoose from "mongoose";

export const userRouter = Router();
userRouter.get(
  "/profile",
  authenticate,
  responseFormatter(async (req, res) => {
    const data = await US.getProfileService(req.user);
    return { status: 200, data };
  }),
);

userRouter.get(
  "/all",
  responseFormatter(async (req, res) => {
    const data = await US.getAllUsers(req.query);
    return { status: 200, data: { count: data.length, users: data } };
  }),
);
userRouter.patch(
  "/profile-pic",
  authenticate,
  multerrLocal().single("profile-pic"),
  responseFormatter(async (req, res) => {
    const data=await US.changeProfilePicService(req.user,req.file)
    return { status: 200, message:"user's profile picture updated successfully",data };
  }),
);
userRouter.delete("/delete-user",authenticate,responseFormatter(async(req,res)=>{

  const data=await US.deleteUser(req.user);
  return {status:200, message:"user deleted successfully", data}

}))



