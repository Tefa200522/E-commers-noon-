import { Router } from "express";
import express from "express"
import * as categorys from "../services/categoryServices.js";
import { validation } from "../middleware/validator.middleware.js";
import { createSchemaValidation, deleteCategoryleValidation, findCategoryValidation, updateCategoryValidation } from "../utils/validators/categoryValidation.js";
import SubCategoryRouter from "./SubCategoryRouter.js";
import { reSizeImage, uploadFile } from "../utils/multer/multer.js";
const router =  Router()


router.post("/",uploadFile('category').single('image'),reSizeImage('category'),
validation(createSchemaValidation),
categorys.applySlugifyCategory,
categorys.createCategory)

router.get ("/", categorys.getAllCategory)
router.get("/:id",validation(findCategoryValidation),categorys.findCategory)

router.put("/:id",uploadFile('category').single('image'),reSizeImage('category'),
validation(updateCategoryValidation),
categorys.applySlugifyCategory,categorys.updateCategory)

router.delete("/:id",validation(deleteCategoryleValidation), categorys.deleteCategory)

// عشان نجيب ال  subCategory من category معينه
router.use("/:categoryId/subCategory", SubCategoryRouter)


export default router;