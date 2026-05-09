import Joi from "joi";
import mongoose from "mongoose";
import slugify from "slugify";
import { Gendar, Role } from "../db/model/userModel.js";

//checkId
export const checkId = (value, helpers)=>{
    if (mongoose.isValidObjectId(value)) {
        return value
    }else{
        return helpers.message('in-valid object id')
    }
}

//checkPrice
export const checkPrice = (value, helpers) => {
  if (typeof value !== 'number') {
    return helpers.message('price must be a number');
  }
  if (value <= 0) {
    return helpers.message('price must be greater than 0');
  }
  return value;
}
//checkPriceAfterDiscount
export const checkPriceAfterDiscount = (value, helpers) => {
  const { price } = helpers.state.ancestors[0];
  if (value > price) {
    return helpers.message('price after discount must be less than price');
  }
  return value;
}
// checkPasswordAndConfirmPassword
export const checkPasswordAndConfirmPassword = (value, helpers) => {
  const { password } = helpers.state.ancestors[0];
  if (value !== password) {
    return helpers.message('confirmPassword does not match password');
  }
  return value;
}

export const generalValidation = {
    firstName: Joi.string().min(3).max(15),
    lastName: Joi.string().min(3).max(15),
    email: Joi.string().email(),
    password: Joi.string().min(6).max(20),
    confirmPassword: Joi.string().custom(checkPasswordAndConfirmPassword),
    age: Joi.number().min(16).max(65),
    gendar: Joi.string().valid(Gendar.male, Gendar.female),
    role: Joi.string().valid(Role.admin, Role.user,Role.maneger),
    profileImage: Joi.string(),

    name :Joi.string().min(2).max(32),
    category: Joi.string().hex().length(24),
    id : Joi.string().custom(checkId),
    categoryId: Joi.string().custom(checkId),
    //product
    title: Joi.string().min(3).max(200),
    description: Joi.string().min(3).max(5000),
    quantity: Joi.number(),
    sold :Joi.number(),
    price :Joi.number().custom(checkPrice),
    priceAfterDiscount: Joi.number().custom(checkPriceAfterDiscount),
    colors: Joi.array(),
    imageCover :Joi.string(),
    image: Joi.string(),
    subCategory : Joi.string().custom(checkId),
    brand: Joi.string().custom(checkId),
    rateAverage: Joi.number().min(1).max(5),
    ratingQuantity :Joi.number(),
    slug: Joi.string(),
    otp: Joi.string().length(6),
    ratings: Joi.number().min(1).max(5),
    user : Joi.string().custom(checkId).length(24),
    product : Joi.string().custom(checkId)
}