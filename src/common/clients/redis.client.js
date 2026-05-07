import { createClient } from "redis";
import redisConfig from "../../config/redis.config.js";


export const redisClient=createClient(redisConfig);
export const connectToRedis=async()=>{
try{
    await redisClient.connect();
    console.log("connected successfully to redis")

}catch(err){
console.log("could not connect to redis ",err);

}
}