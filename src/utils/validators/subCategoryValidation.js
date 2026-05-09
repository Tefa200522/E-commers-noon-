import Joi from "joi";
import { generalValidation } from "../generalValidation.js";


export const createSubCategorySchema = Joi.object().keys({
    name: generalValidation.name.required(),
    category: generalValidation.category.required(),
    categoryId: generalValidation.categoryId.optional()
})


export const findSubCategorySchema = Joi.object({
    id: generalValidation.id.required()
})

export const updateSubCategoryValidation = Joi.object({
    name :generalValidation.name.required(),
    id : generalValidation.id.required(),
})

export const deleteSubCategoryValidation = Joi.object({
    id : generalValidation.id.required(),
})