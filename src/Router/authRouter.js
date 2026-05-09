import { Router } from "express"
import *as Auth from "../services/authServices.js"
import { auth } from "../middleware/auth.middleware.js"
const router = Router()


router.post('/singup',Auth.singup)
router.post('/login',Auth.login)

router.get('/',auth(),Auth.getUserProfile)
router.post('/refresh-token',Auth.refreshToken)

router.post('/confirm-otp',Auth.confirmEmail)

router.post('/resend-email-otp',Auth.resendEmailOtp)
router.post('/forget-pass',Auth.forgetPass)

router.post ('/change-pass',Auth.changePass)

export default router