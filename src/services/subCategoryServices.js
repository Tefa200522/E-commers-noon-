import slugify from "slugify"
import { subCategoryModel } from "../db/model/subCategoryModel.js"
import { successHandler } from "../utils/successHandler.js"
import { NotFoundCategoryException, NotFoundCategoryId } from "../utils/exceptions.js"
import { ApiFeatures } from "../utils/apiFeatures.js"
import { createOne, deleteOne, findOne, updateOne } from "./handlersFactory.js"

export const setCategoryIdToBody = async (req, res, next)=>{
    if(!req.body.category) req.body.category = req.params.categoryId
    next()
}

export const createSubCategory = createOne(subCategoryModel)

export const createFilterObj =async (req, res, next) =>{
    let filterObject = {}
    if (req.params.categoryId)  filterObject = {category :req.params.categoryId};
    req.filterObj = filterObject
    next()
}

export const getAllSubCategory = async (req, res, next)=>{
   const documectCounts = await subCategoryModel.countDocuments()
              const features = new ApiFeatures(subCategoryModel.find(), req.query)
                  .filter()
                  .search()
                  .sort()
                  .limitFields()
                  .paginate(documectCounts);
              const {paginationResult, mongooseQuery} = features
              const subCategories = await mongooseQuery; 
    if (!subCategories) {
        throw new NotFoundCategoryException()
    }
    return successHandler ({res ,msg: "Done",status:(201),count :subCategories.length, paginationResult,data: subCategories})
}

export const findSubCategory = findOne(subCategoryModel)

export const applySlugifySubcategory = async(req, res, next)=>{
    req.body.slug = slugify(req.body.name)
    next();
}
export const updateSubCategory = updateOne(subCategoryModel)


export const deleteSubCategory = deleteOne(subCategoryModel)