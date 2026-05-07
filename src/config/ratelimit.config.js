import { rateLimit } from "express-rate-limit";

const ratLimiter = rateLimit({
    windowMs:60000,
  limit: 20,
  handler: async (req, res, next) => {
    return res
      .status(429)
      .json({
        status: "fail",
        message: "You hit your usage limt for this api",
      });
  },
});
export default ratLimiter;
