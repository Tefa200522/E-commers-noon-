import express from 'express'
import { Router } from 'express'
import *as users from '../services/userServices.js'
import { validation } from '../middleware/validator.middleware.js'
import { createUserValidation, deleteUserValidation, findUserValidation, updateUserValidation } from '../utils/validators/userValidation.js'
import { reSizeImageUser, uploadFile } from '../utils/multer/multer.js'

const router = Router()


router.post ('/',uploadFile('User').single('profileImage'),reSizeImageUser('User'),
    validation(createUserValidation),
    users.createUser)
router.put('/:id',validation(updateUserValidation),users.updateUser)
router.get('/:id',validation(findUserValidation),users.findUser)
router.delete('/:id',validation(deleteUserValidation),users.deleteUser)
export default router