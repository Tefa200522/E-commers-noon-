import { successHandler } from "../utils/successHandler.js"
import {findByIdAndUpdate } from "../db/dbServices.js"
import { FavouriteModel } from "../db/model/favouriteModel.js"
import { NotFoundProductId, NotFoundUserLogin } from "../utils/exceptions.js"

export const addProductFavourite = async (req, res, next) => {
    const { productId } = req.body;
    const favourite = await FavouriteModel.create({
        user: req.user._id,
        product: productId
    })

    return successHandler({
        res,
        msg: "Added to favourite",
        status: 201,
        data: favourite
    })
}

export const getAllFavourite = async (req, res ,next)=>{
    const favourite = await FavouriteModel.find({
        user: req.user._id
    }).populate("product")
    return successHandler ({
        res,
        msg: "Done",
        status: 201,
        count: favourite.length,
        data : favourite
    })
}



export const deleteProductFavourite = async (req, res, next) => {
    const { productId } = req.params;
    if (!productId) {
        throw new NotFoundProductId();
    }
    const favourite = await FavouriteModel.findOneAndDelete({
        user: req.user._id,
        product: productId
    })
    if (!favourite) {
        return res.status(404).json({
            message: "Favourite not found"
        })
    }
    return successHandler({
        res,
        msg: "Deleted successfully"
    })
}