import { redisClient } from "../clients/redis.client.js";
import { BadRequestException } from "../Error/error-exceptions.js";

export const get = async ({ key }) => {
  return redisClient.get(key);
};
export const keys = async ({ pattern = "*" }) => {
  return redisClient.keys(pattern);
};
export const set = async ({ key, value, options }) => {
  return redisClient.set(key, value, options);
};
export const ttl = async ({ key }) => {
  return redisClient.ttl(key);
};
const calculateTtl = ({ exp }) => {
  const currentTime = Math.floor(Date.now() / 1000);
  return exp - currentTime;
};
export const blacklistToken = async ({ jti, exp }) => {
  
  let ttlSeconds;
  if (exp) {
    ttlSeconds = calculateTtl({ exp });
  }
  if (ttlSeconds <= 0) throw new BadRequestException("token expired");

  const result = await set({
    key: jti,
    value: "true",
    options: { EX: ttlSeconds },
  });
  return result;
};

export const isBlacklisted = async ({ jti }) => {
  const jtis = await keys({ pattern: "*" });
  if (jtis.includes(jti)) {
    return true;
  } else {
    return false;
  }
};
