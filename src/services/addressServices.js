import { UserModel } from "../db/model/userModel.js"
import { successHandler } from "../utils/successHandler.js"


export const addAddress = async (req, res, next) => {
    const { alias, details, phone, city  } = req.body
    if (!alias || !details || !phone || !city) {
        throw new Error("Missing address data")
    }
    const user = await UserModel.findByIdAndUpdate(
        req.user._id,
        { $push: { address: { alias , details , phone , city } } },
        { new: true }
    )
    return successHandler({
        res,
        msg: "Address added successfully",
        status: 200,
        data: user
    })
}


export const removeAddress = async (req, res, next) => {
    const { addressId } = req.params
    if (!addressId) {
        throw new Error("not find idAddress")
    }
    const user = await UserModel.findByIdAndUpdate(
        req.user._id,
        {
            $pull: {
                address: { _id: addressId }
            }
        },
        { new: true }
    )
    if (!user) {
        return new Error ("user not found")
    }
    return successHandler({
        res,
        msg: "Address deleted successfully",
        data: user
    })
}


export const getAllAddresses = async (req, res ,next )=>{
    const {id} = req.params
    const user = await UserModel.findById(id).select("address")
    
    return successHandler ({res , msg: "Done", count: user.address.length, data: user.address})
}
