import { coponModel } from "../db/model/coponModel.js"
import { successHandler } from "../utils/successHandler.js";
import { createOne } from "./handlersFactory.js";



export const createCopon = async (req ,res ,next)=>{
    const {name , expire ,discount} = req.body
    const copon = await coponModel.create({
        name,
        expire,
        discount
    })
    return successHandler({res, msg:"Done", data : copon})
}

export const getCoupons = async (req, res, next) => {
    const coupons = await coponModel.find()
    if (coupons.length === 0) {
        throw new Error("No coupons found");
    }
    return successHandler({
        res,
        msg: "Done",
        count :coupons.length,
        data: coupons
    })
}

export const updateCoupon = async (req ,res, next)=>{
    const coupon = await coponModel.findByIdAndUpdate( 
        req.params.id,req.body,
        {new :true})

    return successHandler ({res , msg:"Done",data: coupon})
}

export const deleteCoupon = async (req , res, next)=>{
    const {id} = req.params
    const coupon = await coponModel.findByIdAndDelete(id)

    return successHandler ({res})
}