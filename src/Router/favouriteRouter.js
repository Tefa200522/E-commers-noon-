import express from 'express'
import { Router } from 'express'
import *as favourite from '../services/favouriteServices.js'
import { auth } from '../middleware/auth.middleware.js'



const router = Router()

router.post ('/' ,auth(),favourite.addProductFavourite)

router.delete('/:productId',auth(), favourite.deleteProductFavourite)
router.get ('/',auth(),favourite.getAllFavourite)




export default router