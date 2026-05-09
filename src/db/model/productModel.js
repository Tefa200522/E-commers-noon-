import mongoose, { model, Schema } from "mongoose"
import slugify from "slugify";


const productSchema = new Schema({
    title :{
        type: String,
        trim : true,
        minlength : 3,
        required : true,
        unique : true
    },
    slug :{
        type :String,
        required: true,
        lowercase :true
    },
    description:{
        type :String,
        required:true
    },
    quantity:{
        type : Number,
        required: true
    },
    sold:{
        type: Number,
        default: 0
    },
    price :{
        type :Number,
        required :true,
        trim :true
    },
    priceAfterDiscount:{
        type: Number
    },

    colors :[String],

    imageCover:{
        type :String,
        required :true
    },
    image: [String],

    category:{
        type :mongoose.Schema.ObjectId,
        ref : "Category",
        required :true
    },
    subCategory:[{
        type :mongoose.Schema.ObjectId,
        ref: "subCategory"
    }],
    brand:{
        type: mongoose.Schema.ObjectId,
        ref: "brand"
    },
    rateAverage:{
        type: Number,
        min: [1,"rate must be above or equal 1.0"],
        max :[5,"rate must be below equal 5.0"],
        required: true
    },
    ratingQuantity:{
        type: Number,
        required :true,
        default :0
    }

},{
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    timestamps: true,
}) 

productSchema.virtual("reviews",{
    ref: "Review",
    foreignField: 'product',
    localField: '_id'
})


export const productModel = model("product", productSchema)