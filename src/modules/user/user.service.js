
import { SYSTEM_ROLES } from "../../common/constants.js";
import {
  BadRequestException,
  UnauthorizedException,
} from "../../common/Error/error-exceptions.js";
import { decrypt } from "../../common/Security/encryption.js";
import { verifyToken } from "../../common/Security/tokens.js";
import envConfig from "../../config/env.config.js";
import userRepository from "../../DB/repository/user.repository.js";
import messageRepositery from "../../DB/repository/message.repositery.js";
import mongoose from "mongoose";
// import AfricasTalking from "africastalking"
export const getProfileService = async (user) => {
  if (user.phoneNumber) {
    const decryptedPhone = decrypt(user.phoneNumber);
    user.phoneNumber = decryptedPhone;
  }
  return { user };
};
export const getAllUsers = async (query) => {
  const { limit, page } = query;
  let skip = (page - 1) * limit;
  const users = userRepository.findAllDocuments(
    {},
    { password: 0, __v: 0, phoneNumber: 0 },
    limit,
    skip,
  );
  return users;
};

export const changeProfilePicService = async (user, file) => {
    if(!file || !file.path) throw new BadRequestException("provide file")
  const profile = await userRepository.findByIdAndUpdateDocument(
    user._id,
    { profilePhoto: `${envConfig.app.APP_URL}\\${file.path}` },
    { returnDocument: "after", projection: { profilePhoto: 1 } },
  );
 
  return {profilePhoto:profile.profilePhoto};
};

export const deleteUser=async(user)=>{
  const session=await mongoose.startSession();
  session.startTransaction();
  try {
   const deleteAllUserMessages=await messageRepositery.deleteAllDocuments({recieverId:user._id});
   const deleteUser=await userRepository.findByIdAndDeleteDocument(user._id);
   await session.commitTransaction();
   session.endSession();
   return {data:{userMessages:deleteAllUserMessages,deletedUser:deleteUser}}
  } catch (error) {
    await session.abortTransaction();
  session.endSession();
  throw error;
  }
}



