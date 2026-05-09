import { Router } from "express"
import *as Review from "../services/reviewServices.js"
import { validation } from "../middleware/validator.middleware.js";
import { creataReviewValidation, deleteReviewValidation, FindReviewValidation, updateReviewValidation } from "../utils/validators/reviewValidation.js";



const router= Router({mergeParams:true})

router.post ('/',Review.setProductIdToBody,validation(creataReviewValidation),Review.createReview)
router.get ('/:id',validation(FindReviewValidation),Review.findReview)
router.get ('/',Review.getAllReview)
router.delete ('/:id',validation(deleteReviewValidation),Review.deleteReview)
router.put ('/:id',validation(updateReviewValidation),Review.updateReview)

export default router