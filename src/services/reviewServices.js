import { ReviewModel } from "../db/model/reviewModel.js";
import { NotFoundReview } from "../utils/exceptions.js";
import { createOne, deleteOne, findOne, updateOne } from "./handlersFactory.js";
import { ApiFeatures } from "../utils/apiFeatures.js"
import { successHandler } from "../utils/successHandler.js";

export const setProductIdToBody = async (req, res, next)=>{
    if(!req.body.product) req.body.product = req.params.productId
    if (!req.body.user) req.body.user = req.user._id;

    next()
}

export const createReview = createOne(ReviewModel)

export const getAllReview = async (req, res , next)=>{
    const documectCounts = await ReviewModel.countDocuments()
        const features = new ApiFeatures(ReviewModel.find(), req.query)
            .filter()
            .search()
            .sort()
            .limitFields()
            .paginate(documectCounts);
        const {paginationResult, mongooseQuery} = features
        const reviews = await mongooseQuery;

    if (!reviews) {
        throw new NotFoundReview()
    }
    return successHandler({res, msg:"Done", status:(200),count :reviews.length, paginationResult, data: reviews})
}

export const findReview = findOne(ReviewModel)

export const deleteReview = deleteOne(ReviewModel)

export const updateReview = updateOne(ReviewModel)