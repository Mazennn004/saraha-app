import envConfig from "./env.config.js";

const emailConfig={
    service:envConfig.email.service,
    auth:{
        user:envConfig.email.user,
        pass:envConfig.email.pass
    }
}

export default emailConfig