import { UserModel } from "../db/model/userModel.js"
import { NotFoundUser } from "../utils/exceptions.js"
import { successHandler } from "../utils/successHandler.js"


export const createUser = async(req, res ,next)=>{
    const {firstName , lastName ,email, password, profileImage,confirmPassword }= req.body
    const user = await UserModel.create({
        firstName,
        lastName,
        email,
        password,
        profileImage,
        confirmPassword
    })
    return successHandler ({res, msg :"Done",status:201,data: user})
}

export const updateUser = async (req , res, next)=>{
    const {id}= req.params
    const user = await UserModel.findByIdAndUpdate(
        id,
        req.body,
        {new :true}
    )
    return successHandler({res, msg:"Done", status:200,data: user})
}

export const findUser = async (req , res, next )=>{
    const {id} = req.params
    const user = await UserModel.findById(id)
    if (!user) {
        throw new NotFoundUser()
    }
    return successHandler({res, status:(200), data:user})
}

export const deleteUser = async (req, res, next)=>{
    const {id} = req.params
    const user = await UserModel.findByIdAndDelete(id)
    if (!user) {
        throw new NotFoundUser()
    }
    return successHandler({res})
}


