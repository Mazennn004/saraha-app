import {
  BadRequestException,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from "../../common/Error/error-exceptions.js";
import userRepository from "../../DB/repository/user.repository.js";
import { encrypt } from "./../../common/Security/encryption.js";
import { hash, compare } from "./../../common/Security/hash.js";
import { generateToken, verifyToken } from "./../../common/Security/tokens.js";
import envConfig from "../../config/env.config.js";
import { PROVIDERS, SYSTEM_ROLES } from "../../common/constants.js";
import { OAuth2Client } from "google-auth-library";
import crypto from "crypto";
import { blacklistToken, isBlacklisted } from "../../common/services/redis.service.js";
import { emailEvents } from './../../common/services/email.service.js';

const keys = envConfig.jwtToken;
const client = new OAuth2Client();
const verifyGoogleToken = async (token) => {
  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: envConfig.gcp.clientID,
  });
  return ticket.payload;
};
export const signUpService = async (body) => {
  if (!body) throw new BadRequestException("Provide a body");
  const { email, phoneNumber, firstName, lastName, password } = body;
  const emailExists = await userRepository.findOneDocument(
    { email },
    { email: 1 },
  );
  if (emailExists) throw new ConflictException("user already exists");
  const hashedPassword = await hash(password);
  let encryptedPhone;
  if (phoneNumber) {
    encryptedPhone = encrypt(phoneNumber);
  }
  let randomOTP=Math.floor(100000 + Math.random() * 900000);
  emailEvents.emit("sendEmail",{to:email,subject:"Saraha App Email Verification Code",body:`The Verifcation Code is ${randomOTP}`})
  await userRepository.createDocument({
    firstName,
    lastName,
    email,
    phoneNumber: encryptedPhone,
    password: hashedPassword,
    googleId: `${Date.now()}`,
    otps:[{value:randomOTP,expiresAt:Date.now()+5*60*1000}],
  });
};
export const loginService = async (body) => {
  if (!body) throw new BadRequestException("Provide a body");
  const { email, password } = body;
  const user = await userRepository.findOneDocument({ email });
  if (!user) throw new UnauthorizedException("email or password is not correct");
  const isPasswordMatched = await compare(password, user.password);
  if (!isPasswordMatched)
    throw new UnauthorizedException("email or password is not correct");
  let signatureKey;
  user.role == SYSTEM_ROLES.ADMIN
    ? (signatureKey = keys.admin)
    : (signatureKey = keys.user);
  const accessToken = generateToken(
    { sub: user._id, email: user.email, role: user.role },
    signatureKey.access,
    signatureKey.accessExpiry,
  );
  const refreshToken = generateToken(
    { sub: user._id, email: user.email, role: user.role },
    signatureKey.refresh,
    signatureKey.refreshExpiry,
  );
  return {
    accessToken,
    refreshToken,
  };
};

export const refreshTokenService = async (headers) => {
  const { token } = headers;

  if (!token) throw new BadRequestException("Provide the token in req headers");
  const payload = verifyToken(token, keys.user.refresh);
  
  const isLoggedOut=await isBlacklisted({jti:payload.jti});
  if(isLoggedOut) throw new UnauthorizedException("user has logged out please log in again")
  const user = await userRepository.findDocumentById(payload.sub);
  if (!user) throw new NotFoundException("user not found");
  const accessToken = generateToken(
    { sub: payload.sub, email: payload.email, role: payload.role },
    keys.user.access,
    keys.user.accessExpiry,
  );
  return { accessToken };
};
export const registerWithGoogle = async (headers) => {
  const { token } = headers;
  if (!token)
    throw new BadRequestException("provide the goolge token in headers");
  const payload = await verifyGoogleToken(token);
  if (!payload.email_verified)
    throw new UnauthorizedException("google email is not verified");
  const user = await userRepository.findOneDocument({
    $or: [{ email: payload.email }, { googleId: payload.sub }],
    provider: PROVIDERS.google,
  });
  if (user) {
    const updated = await userRepository.findByIdAndUpdateDocument(user._id, {
      firstName: payload.given_name,
      lastName: payload.family_name,
      email: payload.email,
      profilePhoto: payload.picture,
      isEmailVerified:true
    });
    const accessToken = generateToken(
      {
        sub: updated._id,
        email: updated.email,
        role: updated.role,
      },
      keys.user.access,
      keys.user.accessExpiry,
    );
    const refreshToken = generateToken(
      {
        sub: updated._id,
        email: updated.email,
        role: updated.role,
      },
      keys.user.refresh,
      keys.user.refreshExpiry,
    );
    return { status: 200, accessToken, refreshToken };
  } else {
    const hashedGooglePassword = await hash(crypto.randomBytes(32));
    const newGoogleUser = await userRepository.createDocument({
      email: payload.email,
      firstName: payload.given_name,
      lastName: payload.family_name,
      password: hashedGooglePassword,
      provider: PROVIDERS.google,
      googleId: payload.sub,
      profilePhoto: payload.picture,
        isEmailVerified:true
    });
    const accessToken = generateToken(
      {
        sub: newGoogleUser._id,
        email: newGoogleUser.email,
        role: newGoogleUser.role,
      },
      keys.user.access,
      keys.user.accessExpiry,
    );
    const refreshToken = generateToken(
      {
        sub: newGoogleUser._id,
        email: newGoogleUser.email,
        role: newGoogleUser.role,
      },
      keys.user.refresh,
      keys.user.refreshExpiry,
    );
    return { status: 201, accessToken, refreshToken };
  }
};
export const logOutService=async (user,accessToken,refreshToken)=>{
if(!accessToken && !refreshToken) throw new BadRequestException("Provide refresh token and access token in headers");
 let signatureKey;
  user.role == SYSTEM_ROLES.ADMIN
    ? (signatureKey = keys.admin)
    : (signatureKey = keys.user);
   const {exp:refreshExp,jti:refreshJti}= verifyToken(refreshToken,signatureKey.refresh);
   const {exp:accessExp,jti:accessJti}=verifyToken(accessToken,signatureKey.access);



Promise.all([blacklistToken({jti:refreshJti,exp:refreshExp}),blacklistToken({jti:accessJti,exp:accessExp})])
   return {refreshJti,accessJti}
};

export const verifyEmailService=async(body)=>{
  if(!body) throw new BadRequestException("provide a body");
  const {otp,email}=body;

  const user=await userRepository.findOneDocument({email})
  if(!user) throw new NotFoundException("user not found");

  const validOTP=user.otps.find(({value})=>value==otp);
  let newOTPs=user.otps.filter(({value})=>value!==otp)
  if(!validOTP) throw new BadRequestException("OTP Not Correct") 
  if(validOTP.expiresAt<Date.now()) {
     const lol=await userRepository.findByIdAndUpdateDocument(user._id,{otps:newOTPs},{new:true})
    console.log(lol);
    throw new BadRequestException("OTP expired!!");
   
    
  }
  

  const verifiedUser=await userRepository.findByIdAndUpdateDocument(user._id,{isEmailVerified:true,otps:newOTPs},{new:true})
return verifiedUser

}