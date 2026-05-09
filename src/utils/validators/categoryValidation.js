import Joi from "joi"
import { generalValidation } from "../generalValidation.js"

export const createSchemaValidation = Joi.object({
  name : generalValidation.name.required(),
  image: generalValidation.image.optional()
}).required()



export const findCategoryValidation = Joi.object({
  id: generalValidation.id.required()
})


export const updateCategoryValidation = Joi.object({
  name: generalValidation.name.required(),
  id: generalValidation.id.required(),
  image : generalValidation.image.optional()
  
})

export const deleteCategoryleValidation = Joi.object({
  id:generalValidation.id.required()
})