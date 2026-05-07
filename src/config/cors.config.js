import envConfig from "./env.config.js"
const  origins=envConfig.client.urls
const corsOptions={origin:origins}

export default corsOptions