import Joi from "joi"

const loginSchmea={
    body:Joi.object({
        email:Joi.string().email().required().messages({"string.email":"lol"}),
        password:Joi.string().required().min(6)
    })
}
export default loginSchmea