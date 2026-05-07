import "./config/env.config.js";
import envConfig from "./config/env.config.js";
import express from "express";
import { connectToDB } from "./DB/db.connetion.js";
import globalErrorHandler from "./middlewares/global-error-handler.middleware.js";
import { User } from "./DB/models/user.model.js";
import { responseFormatter } from "./middlewares/response-formatter.middleware.js";
import { compare, hash } from "./common/Security/hash.js";
import { Message } from "./DB/models/message.model.js";
import { NotFoundException } from "./common/Error/error-exceptions.js";
import { authRouter } from "./modules/auth/auth.controller.js";
import { userRouter } from "./modules/user/user.controller.js";
import cors from "cors";
import corsOptions from "./config/cors.config.js";
import { messageRouter } from "./modules/message/message.controller.js";
import signupSchema from "../validators/auth/signup.schema.js";
import { connectToRedis, redisClient } from "./common/clients/redis.client.js";
import { sendEmail } from "./common/services/email.service.js";
import transporter, {
  checkSMTPConnetion,
} from "./common/clients/email.client.js";
import helmet from "helmet";
import ratLimiter from "./config/ratelimit.config.js";

const app = express();
const PORT = parseInt(envConfig.app.PORT);
//db connection
connectToDB();
//redis connection
connectToRedis();
//email sending service availabillty
checkSMTPConnetion();
app.use(ratLimiter)
app.use(helmet());

app.use(cors(corsOptions));

app.use("/uploads", express.static("uploads"));
app.use(express.json());

//App Welcome Message
app.get(
  "/",
  responseFormatter(async (req, res, next) => {
    return { status: 200, message: "Welcome to Saraha App Server" };
  }),
);
//routers
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/messages", messageRouter);

//invalid path handler
app.use("{/*demo}", (req, res) => {
  throw new NotFoundException("invalid route", "NOT_FOUND", 404, {
    invalidUrl: `${req.baseUrl}`,
  });
});

//global error handler
app.use(globalErrorHandler);

//server init
app.listen(PORT, (err) => {
  if (err) {
    console.log("could not establish server", err);
    return;
  }
  console.log(`server is running on port ${PORT}`);
});
