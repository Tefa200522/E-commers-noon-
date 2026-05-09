import slugify from "slugify";
import { productModel } from "../db/model/productModel.js"
import { successHandler } from "../utils/successHandler.js"
import { NotFoundProductException, NotFoundProductId } from "../utils/exceptions.js";
import { CategoryModel } from "../db/model/catecoryModel.js";
import { subCategoryModel } from "../db/model/subCategoryModel.js";
import { ApiFeatures } from "../utils/apiFeatures.js";
import { deleteOne, findOne, updateOne } from "./handlersFactory.js";

export const createProduct = async (req, res, next)=>{
    const {
        title ,description ,quantity ,price ,priceAfterDiscount ,
        category ,imageCover,rateAverage ,subCategory
    } = req.body
        const isCategoryExist = await CategoryModel.findById(category);
            if (!isCategoryExist) {
                throw new Error("Category not found");
        }
        const isSubCategoryExist = await subCategoryModel.findById(subCategory)
            if (!isSubCategoryExist) {
                throw new Error("SubCategory not found")
            }    
            if (isSubCategoryExist.category.toString() !== category) {
                throw new Error("SubCategory does not belong to this Category")
            }

    const slug = slugify(title, { lower: true });
    const product = await productModel.create({
        title ,description ,quantity ,price ,priceAfterDiscount ,
        category ,imageCover ,rateAverage,slug,subCategory
    })
    return successHandler ({res, msg:"Done",status:(201),data: product})
}

export const getAllProduct = async (req, res, next)=>{
    const documectCounts = await productModel.countDocuments()
    const features = new ApiFeatures(productModel
        .find().populate({path: "category",select: "name -_id"}), req.query)
        .filter()
        .search()
        .sort()
        .limitFields()
        .paginate(documectCounts);
    const {paginationResult, mongooseQuery} = features
    const product = await mongooseQuery;
    if (!product ) {
            throw new NotFoundProductException()
        }
        return successHandler({res ,msg:"Done",status:(200),count:product.length,paginationResult,data: product })
}

export const findProduct = findOne(productModel,'reviews')

export const applySlugifyTitle = async(req, res, next)=>{
    req.body.slug = slugify(req.body.title)
    next();
}
export const updateProduct = updateOne(productModel)

export const deleteProduct = deleteOne(productModel)