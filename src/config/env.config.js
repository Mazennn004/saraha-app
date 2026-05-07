import { config } from "dotenv";
config({ path: [`.${process.env.APP_ENV}.env`, ".env"] });
console.log({ enviroment: process.env.APP_ENV });

const envConfig = {
  app: {
    APP_ENV: process.env.APP_ENV ?? "dev",
    PORT: process.env.PORT ?? 8000,
    APP_URL: `${process.env.APP_URL}${process.env.PORT}`,
  },
  database: {
    MONGO_URI: process.env.MONGO_URI,
  },
  encryption: {
    key: process.env.ENCRYPTION_KEY || "default key",
    iv_length: process.env.IV_LENGTH || 16,
  },
  jwtToken: {
    admin: {
      access: process.env.ACCESS_ADMIN_JWT_KEY,
      refresh: process.env.REFRESH_ADMIN_JWT_KEY,
      accessExpiry: process.env.ACCESS_ADMIN_EXPIRY,
      refreshExpiry: process.env.REFRESH_ADMIN_EXPIRY,
    },
    user: {
      access: process.env.ACCESS_USER_JWT_KEY,
      refresh: process.env.REFRESH_USER_JWT_KEY,
      accessExpiry: process.env.ACCESS_USER_EXPIRY,
      refreshExpiry: process.env.REFRESH_USER_EXPIRY,
    },
  },
  client: {
    urls: process.env.CLIENTS.split(","),
  },
  gcp: {
    clientID: process.env.GCP_CLIENT_ID,
  },
  redis: {
    url: process.env.REDIS_URL,
  },
  email:{
    service:process.env.EMAIL_SERVICE,
    user:process.env.EMAIL_USER,
    pass:process.env.EMAIL_PASS

  }
};
export default envConfig;
