import { Router } from "express";
import *as Brand from "../services/brandServices.js"
import { createBrandValidation, deleteBrandValidation, FindBrandValidation, updateBrandValidation } from "../utils/validators/brandValidation.js";
import { validation } from "../middleware/validator.middleware.js";
import { reSizeImage, uploadFile } from "../utils/multer/multer.js";



const router = Router()

router.post("/",uploadFile('brand').single('image'),reSizeImage('brand'),
validation(createBrandValidation),
Brand.applySlugifyBrand,
Brand.createBrand)

router.get("/",Brand.getAllBrand)
router.get("/:id",validation(FindBrandValidation),Brand.FindBrand)
router.put("/:id",validation(updateBrandValidation),Brand.applySlugifyBrand,Brand.updateBrand)
router.delete("/:id",validation(deleteBrandValidation),Brand.deleteBrand)
export default router