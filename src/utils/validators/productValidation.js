import Joi from "joi";
import { generalValidation } from "../generalValidation.js";
import mongoose from "mongoose";
import { CategoryModel } from "../../db/model/catecoryModel.js";

export const createProductValidation = Joi.object({
    title: generalValidation.title.required(),
    quantity : generalValidation.quantity.required(),
    price : generalValidation.price.required(),
    priceAfterDiscount : generalValidation.priceAfterDiscount.optional(),
    category : generalValidation.category.required(),
    rateAverage : generalValidation.rateAverage.required(),
    imageCover: generalValidation.imageCover.required(),
    description: generalValidation.description.required(),
    slug : generalValidation.slug.optional(),
    subCategory: generalValidation.subCategory.optional()
})

export const findProductValidation = Joi.object({
    id: generalValidation.id.required()
})

export const updateProductValidation = Joi.object({
    id: generalValidation.id.required(),
    title :generalValidation.title.required(),
    price : generalValidation.price.optional()
})

export const deleteProductValidation = Joi.object({
    id: generalValidation.id.required()
})