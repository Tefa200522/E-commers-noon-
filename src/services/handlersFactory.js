import { Model } from "mongoose";
import { NotFoundDocument } from "../utils/exceptions.js";
import { successHandler } from "../utils/successHandler.js";

export const deleteOne = (Model) =>
    async (req, res ,next)=>{
        const {id} = req.params
        const document = await Model.findByIdAndDelete(id)
        if (!document) {
            throw new NotFoundDocument()
        }
        await Model.findByIdAndDelete(id)
        return successHandler({res })
    }
export const updateOne = (Model) =>
    async (req, res, next )=>{
    const document = await Model.findByIdAndUpdate(req.params.id,req.body ,{new :true})
    if (!document) {
        throw new NotFoundDocument()
    }
    document.save()
    return successHandler ({res ,msg :"Done", status:(200), data :document})
}
export const createOne = (Model) =>
    async (req, res ,next) =>{
    const document = await Model.create(req.body)
    return successHandler ({res, msg :"Done", status:(201), data: document})
    }
export const findOne = (Model , populateOpt)=>
    async (req, res, next)=>{
    const {id} = req.params
    let query = Model.findById(id)
    if (populateOpt) {
        query = query.populate(populateOpt)
    }
    const document = await query
    if (!document) {
        throw new NotFoundDocument()
    }
    return successHandler ({res, status:(200), data:document})
}

