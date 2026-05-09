import Joi from "joi";
import { generalValidation } from "../generalValidation.js";



export const creataReviewValidation = Joi.object({
    title: generalValidation.title.required(),
    ratings : generalValidation.ratings.required(),
    user : generalValidation.user.required(),
    product : generalValidation.product.required()
})

export const FindReviewValidation = Joi.object({
    id : generalValidation.id.required()
})

export const updateReviewValidation = Joi.object({
    title :generalValidation.name.optional(),
    id : generalValidation.id.required(),
    ratings : generalValidation.ratings.optional()
})

export const deleteReviewValidation = Joi.object({
    id: generalValidation.id.required()
})