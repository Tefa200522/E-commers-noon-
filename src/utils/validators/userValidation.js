import Joi from "joi";
import { generalValidation } from "../generalValidation.js";


export const createUserValidation = Joi.object({
    firstName: generalValidation.firstName.required(),
    lastName: generalValidation.lastName.required(),
    email : generalValidation.email.required(),
    password : generalValidation.password.required(),
    profileImage :generalValidation.profileImage.optional(),
    confirmPassword : generalValidation.confirmPassword.optional()

})

export const updateUserValidation = Joi.object({
    id: generalValidation.id.required(),
    firstName: generalValidation.firstName.optional(),
    lastName: generalValidation.lastName.optional(),
    email : generalValidation.email.optional(),
    password : generalValidation.password.optional(),
    profileImage :generalValidation.profileImage.optional()
})

export const findUserValidation = Joi.object({
    id : generalValidation.id.required()
})

export const deleteUserValidation = Joi.object({
    id : generalValidation.id.required()
})




