import envConfig from "../config/env.config.js";

const globalErrorHandler = async (err, req, res, next) => {
  return res
    .status(err?.statusCode || 500)
    .json({
      status:"fail",
      message: `${err.message || "Internal server error"}`,
      code:`${err.code || "INTERNAL_SERVER_ERR"}`,
      details:err.details || {},
      stack: `${envConfig.app.APP_ENV == "dev" ? err.stack : null}`,
    });
};
export default globalErrorHandler
