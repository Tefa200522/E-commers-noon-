import { Router } from "express";
import *as Copon from '../services/coponServices.js'




const router = Router()


router.post('/',Copon.createCopon)
router.get('/',Copon.getCoupons)
router.delete('/:id',Copon.deleteCoupon)
router.put('/:id',Copon.updateCoupon)
export default router