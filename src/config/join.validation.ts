import Joi from "joi";

export const JoinValidation = Joi.object({
    MONGODB: Joi.required(),
    DEFAUL_LIMIT: Joi.number().default(10),
    PORT: Joi.number().default(3000)
})