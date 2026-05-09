import { UserModel } from "../db/model/userModel.js"
import {template} from "../utils/emailSendar/generateHTML.js"
import { decodeToken, tokenTypes } from "../middleware/auth.middleware.js";
import { InvalidCredentialsException, InvalidOtpException, NotConfirmedEmail, NotFoundEmailException, NotFoundException, OTPExpiredException } from "../utils/exceptions.js"
import { successHandler } from "../utils/successHandler.js";
import jwt from 'jsonwebtoken'
import { customAlphabet } from "nanoid";
import { sendEmail } from "../utils/emailSendar/sendEmail.js";
import { compare, hash } from "../utils/bcrypt.js";
import { findByEmail } from "../db/dbServices.js";

export const singup = async (req , res ,next)=>{
    const {firstName, lastName, email, password, gendar, role, age, phone} =req.body
    const isExsit = await UserModel.findOne({email})
    if (isExsit) {
        throw new NotFoundEmailException()
    }
    const custom = customAlphabet('0123456789')
    const otp = custom(6)
    const subject =  'email confirmation'
    const html = template(otp , firstName,subject)
    const user = await UserModel.create({
        firstName,
        lastName,
        email,
        password,
        gendar,
        role,
        age,
        phone,
        emailOtp:{
            otp : hash(otp),
            expiredAt : Date.now() + 1000 * 60
        }
    })
    await sendEmail({to:user.email, html, subject})
    return successHandler ({res ,data:user, status:201})
}

export const confirmEmail = async (req , res, next )=>{
    const {otp , email} = req.body
    const user = await UserModel.findOne({email})
    if (!user) {
        throw new NotFoundException('email')
    }
    if (!user.emailOtp.otp) {
        throw new Error("no otp exist", { cause: 409 });
    }
    if (user.emailOtp.expiredAt <= Date.now()) {
        throw new OTPExpiredException();
    }
    if ( !compare(otp , user.emailOtp.otp)) {
        throw new InvalidOtpException()
    }
    await user.updateOne({
        confirmed : true,
        $unset:{
            emailOtp :""
        }
    })
    return successHandler({res})
}

export const resendEmailOtp = async (req, res, next)=>{
    const {email} = req.body
    const user = await findByEmail(email)
    if ( !user) {
        throw new NotFoundException('email')
    }
    if (user.confirmed) {
        throw new Error(" alread confirmed ", { cause: 400 });
    }
    if (user.emailOtp && user.emailOtp.expiredAt > Date.now()) {
        throw new Error("use last sent otp", { cause: 400 });
    }

    const custom = customAlphabet('0123456789')
    const otp = custom(6)
    const subject =  'email confirmation (resend otp)'
    const html = template(otp , user.firstName,subject)
    await sendEmail({to:user.email, html, subject})
    await user.updateOne({
        emailOtp:{
            otp : hash(otp),
            expiredAt : Date.now()+1000 * 30
        }
    })
    return successHandler({res})
}
export const login = async (req, res, next )=>{
    const {email, password} = req.body
    const user = await UserModel.findOne({email})

    if (!user?.confirmed) {
        throw new NotConfirmedEmail()
    }
    if (!user || !user.checkPassword(password)) {
        throw new InvalidCredentialsException()
    }

    const accessToken = jwt.sign({
        _id: user._id
    },process.env.ACCESS_SEGNATURE,{
        expiresIn: "10 M"
    })

    const refreshToken = jwt.sign({
        _id: user._id
    },process.env.REFRESH_SEGNATURE,{
        expiresIn: "7 D"
    })

    return successHandler({
        res,
        data:{
            accessToken,
            refreshToken
        },
        status:200})
}

export const refreshToken = async (req, res, next)=>{
    const {refreshToken} = req.body
    const user = await decodeToken({authoization: refreshToken, type : tokenTypes.refresh})

    const accessToken = jwt.sign({
        _id: user._id
    },process.env.ACCESS_SEGNATURE,{
        expiresIn: "10 M"
    })
    return successHandler({
    res,
    data:{
        accessToken
        },
    status:201})
}

export const getUserProfile = async(req, res, next )=>{
    const user = req.user
    return successHandler({res, data: user})
}

export const forgetPass = async (req, res, next)=>{
    const {email} = req.body
    const user = await findByEmail(email)
    if (!user) {
        throw new NotFoundException("email")
    }
    if (!user.confirmed) {
        throw new Error("user not confirmed", { cause: 409 });
    }
    const custom = customAlphabet("0123456789");
  const otp = custom(6);
  const subject = "forget Password ";
  const html = template(otp, user.firstName, subject);
  await sendEmail({ to: user.email, html, subject });
  await user.updateOne({
    passwordOtp: {
      otp: hash(otp),
      expiredAt: Date.now() + 1000 * 30,
    },
  });
  return successHandler({ res });
}

export const changePass = async (req, res, next)=>{
    const {email, otp, password} = req.body
    const user = await findByEmail(email)
    if (!user) {
        throw new NotFoundException("user")
    }
    if (!user.passwordOtp.otp) {
        throw new Error("no otp exist", { cause: 409 })
    }
    if (user.passwordOtp.expiredAt <= Date.now()) {
        throw new OTPExpiredException();
    }
    if (!compare(otp, user.passwordOtp.otp)) {
        throw new InvalidOtpException();
    }
    await user.updateOne({
        password,
        $unset :{
            passwordOtp: ""
        },
        changedCredentialsAt: Date.now()
    })
    
    return successHandler({res})
}