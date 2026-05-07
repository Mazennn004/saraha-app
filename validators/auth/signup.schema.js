import Joi from "joi";

const signupSchema = {
  body: Joi.object({
    firstName: Joi.string().required().min(3).max(50).messages({}),
    lastName: Joi.string().required().min(3).max(50),
    email: Joi.string().email().required(),
    password: Joi.string().required().min(6),
    rePassword:Joi.ref("password"),
    phoneNumber: Joi.string().optional(),
  }),
};

export default signupSchema;
