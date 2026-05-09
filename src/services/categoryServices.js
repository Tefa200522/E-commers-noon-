import { CategoryModel } from "../db/model/catecoryModel.js";
import slugify from "slugify";
import { successHandler } from "../utils/successHandler.js";
import { NotFoundCategoryException, NotFoundCategoryId } from "../utils/exceptions.js";
import { ApiFeatures } from "../utils/apiFeatures.js"
import { createOne, deleteOne, findOne, updateOne } from "./handlersFactory.js";

export const createCategory = createOne(CategoryModel)

export const getAllCategory = async (req , res , next )=>{
   const documectCounts = await CategoryModel.countDocuments()
           const features = new ApiFeatures(CategoryModel.find(), req.query)
               .filter()
               .search()
               .sort()
               .limitFields()
               .paginate(documectCounts);
           const {paginationResult, mongooseQuery} = features
           const categores = await mongooseQuery;
    if (!categores ) {
        throw new NotFoundCategoryException()
    }
    return successHandler ({res, msg : "Done", count: categores.length ,status: (201),paginationResult,data: categores})
}


export const findCategory = findOne(CategoryModel)

export const applySlugifyCategory = async(req, res, next)=>{
    req.body.slug = slugify(req.body.name)
    next();
}

export const updateCategory = updateOne(CategoryModel)

export const deleteCategory = deleteOne(CategoryModel)


