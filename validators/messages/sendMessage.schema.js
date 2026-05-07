import Joi from "joi";


const sendMessageSchema={
    body:Joi.object({
        content:Joi.string().required().min(3),
        recieverId:Joi.string().required()
    })
}