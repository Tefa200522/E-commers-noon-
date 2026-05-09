import mongoose, { model, Schema } from "mongoose";

const cartSchema = new Schema({
    cartItem :[{
        product : {
            type:mongoose.Schema.ObjectId,
            ref : 'product'
        },
        quantity:{
            type:Number,
            default:1
        },
        
        color :String,
        price :Number
    },
],
    totalCartPrice: Number,
    totalPriceAfterDiscount :Number,
    user :{
        type : mongoose.Schema.ObjectId,
        ref : "User"
    },
    subTotal:{
        type:Number,
        default:0
    },
    coupon:{
        type: mongoose.Schema.ObjectId,
        ref : "copon"
    },
    discount:{
        type:Number,
        default:0
    },
    finalPrice:{
        type: Number,
        default: 0
},
},{
    timestamps :true
})


export const cartModel = model('cart', cartSchema)