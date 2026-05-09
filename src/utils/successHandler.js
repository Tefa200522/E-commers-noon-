
export const successHandler = ({res , status = 200 , msg = "Done" , count,paginationResult, data})=>{
    return res
    .status(status)
    .json({
        status,
        msg,
        count,
        paginationResult,
        data
    })
}