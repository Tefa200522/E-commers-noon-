import Joi from "joi";
import { generalValidation } from "../generalValidation.js";


export const createBrandValidation = Joi.object({
    name : generalValidation.name.required(),
    image : generalValidation.image.optional()
})

export const FindBrandValidation = Joi.object({
    id : generalValidation.id.required()
})

export const updateBrandValidation = Joi.object({
    name :generalValidation.name.optional(),
    id : generalValidation.id.required(),
    image : generalValidation.image.optional()
})

export const deleteBrandValidation = Joi.object({
    id: generalValidation.id.required()
})