import slugify from "slugify"
import { BrandModel } from "../db/model/brandModel.js"
import { successHandler } from "../utils/successHandler.js"
import { NotFoundBrandException, NotFoundBrandId } from "../utils/exceptions.js"
import { ApiFeatures } from "../utils/apiFeatures.js"
import { createOne, deleteOne, findOne, updateOne } from "./handlersFactory.js"


export const createBrand = createOne(BrandModel);


export const getAllBrand = async (req, res , next)=>{
    const documectCounts = await BrandModel.countDocuments()
        const features = new ApiFeatures(BrandModel.find(), req.query)
            .filter()
            .search()
            .sort()
            .limitFields()
            .paginate(documectCounts);
        const {paginationResult, mongooseQuery} = features
        const brands = await mongooseQuery;

    if (!brands) {
        throw new NotFoundBrandException()
    }
    return successHandler({res, msg:"Done", status:(200),count :brands.length, paginationResult, data: brands})
}

export const FindBrand = findOne(BrandModel)

export const applySlugifyBrand = async(req, res, next)=>{
    req.body.slug = slugify(req.body.name)
    next();
}

export const updateBrand = updateOne(BrandModel);

export const deleteBrand = deleteOne(BrandModel);