import { Router } from "express"

import *as product from "../services/productServices.js"
import { validation } from "../middleware/validator.middleware.js"
import { createProductValidation, deleteProductValidation, findProductValidation, updateProductValidation } from "../utils/validators/productValidation.js"
import { reSizeImage, uploadFile } from "../utils/multer/multer.js"
import reviewRouter from "./reviewRouter.js"

const router = Router()


router.post("/",uploadFile('product').single('image'),reSizeImage('product'),
validation(createProductValidation),
product.createProduct)
router.get("/",product.getAllProduct)
router.get("/:id",validation(findProductValidation),product.findProduct)
router.put("/:id",validation(updateProductValidation),product.applySlugifyTitle,product.updateProduct)
router.delete("/:id",validation(deleteProductValidation),product.deleteProduct)
router.use("/:productId/review", reviewRouter)

export default router