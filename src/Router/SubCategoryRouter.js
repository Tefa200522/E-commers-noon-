import { Router } from "express";

import *as subCategory from "../services/subCategoryServices.js"
import { validation } from "../middleware/validator.middleware.js";
import { createSubCategorySchema, deleteSubCategoryValidation, findSubCategorySchema, updateSubCategoryValidation } from "../utils/validators/subCategoryValidation.js";

// عشان نجيب كل ال sub 
const router = Router({mergeParams :true})

router.post("/",
subCategory.setCategoryIdToBody,
validation(createSubCategorySchema),
subCategory.applySlugifySubcategory,
subCategory.createSubCategory)

router.get("/",subCategory.createFilterObj,subCategory.getAllSubCategory)
router.get("/:id",validation(findSubCategorySchema),subCategory.findSubCategory)
router.put("/:id",validation(updateSubCategoryValidation),subCategory.applySlugifySubcategory,subCategory.updateSubCategory)
router.delete("/:id",validation(deleteSubCategoryValidation),subCategory.deleteSubCategory)
export default router