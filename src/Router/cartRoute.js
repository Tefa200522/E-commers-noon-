import { Router } from "express";
import { auth } from "../middleware/auth.middleware.js";
import *as cart from '../services/cartServices.js'




const router = Router()

router.post('/',auth(),cart.addProductInCart)

router.get('/',auth(),cart.loggedUserCart)
router.put('/:productId',auth(),cart.updateCartItemQuantity)
router.delete('/:itemId',auth(),cart.removeCartItem)
router.post ('/apply-coupon',auth(),cart.coponOfAllCart)
router.delete('/',auth(),cart.deleteCart)
export default router