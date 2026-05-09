
import { StatusCodes } from "http-status-codes";


export const validation = (schema) =>{
    return(req, res, next)=>{

        const data ={
            ...req.body,
            ...req.params,
            ...req.query

        }

        const result = schema.validate(data, req.body,{abortEarly: false})
        if (result.error) {
            throw new Error(result.error, { cause: StatusCodes.BAD_REQUEST})
        }
        next()
    }
}    