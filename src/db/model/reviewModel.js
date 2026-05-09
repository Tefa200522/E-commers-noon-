import mongoose, { model, Schema } from "mongoose";
import { productModel } from "./productModel.js"
export const reviewSchema = new Schema({
    title:{
        type: String
    },
    ratings:{
        type: Number,
        require : true
    },
    user:{
        type : mongoose.Schema.ObjectId,
        ref : "User",
        require: true
    },
    product :{
        type : mongoose.Schema.ObjectId,
        ref : "Product",
        require : true
    }
},{
    timestamps : true
})
reviewSchema.pre(/^find/, async function () {
  this.populate({
    path: 'user',
    select: `firstName + lastName`
  })
})

reviewSchema.statics.calcAverageRatingsAndQuantity = async function (
  productId
) {
  const result = await this.aggregate([
    {
      $match: { product: productId },
    },
    {
      $group: {
        _id: 'product',
        avgRating: { $avg: '$ratings' },
        ratingQuantity: { $sum: 1 },
            }
        }
    ])
if (result.length > 0) {
    await productModel.findByIdAndUpdate(productId, {
        rateAverage: result[0].avgRating,
        ratingQuantity: result[0].ratingQuantity,
    })
    } else {
        await Product.findByIdAndUpdate(productId, {
            rateAverage: 0,
            ratingQuantity: 0,
        })
    }    
}

reviewSchema.post('save', async function () {
    await this.constructor.calcAverageRatingsAndQuantity(this.product)
})
reviewSchema.post('findOneAndDelete', async function (doc) {
    if (doc) {
        await doc.constructor.calcAverageRatingsAndQuantity(doc.product)
    }
})

export const ReviewModel = model ("Review",reviewSchema)
