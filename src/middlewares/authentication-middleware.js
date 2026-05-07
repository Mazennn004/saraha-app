import { SYSTEM_ROLES } from "../common/constants.js";
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from "../common/Error/error-exceptions.js";
import { verifyToken } from "../common/Security/tokens.js";
import envConfig from "../config/env.config.js";
import jwt from "jsonwebtoken";
import userRepository from "../DB/repository/user.repository.js";
import { isBlacklisted } from "../common/services/redis.service.js";

const keys = envConfig.jwtToken;
export const authenticate = async (req, res, next) => {
  const { token } = req.headers;
  if (!token) throw new BadRequestException("provide token in headers");
  const decoded = jwt.decode(token);
  let signatureKey;
  decoded.role == SYSTEM_ROLES.ADMIN
    ? (signatureKey = keys.admin.access)
    : (signatureKey = keys.user.access);
  const payload = verifyToken(token, signatureKey);
  if (!payload.sub) throw new BadRequestException("invalid payload");
  const loggedOut=await isBlacklisted({jti:payload.jti});
  if(loggedOut) throw new UnauthorizedException("user has logged out please log in again")

  
  const user = await userRepository.findDocumentById(payload.sub,{password:0,__v:0});

  if (!user) throw new NotFoundException("user not found");
  req.user = user;
  next();
};
