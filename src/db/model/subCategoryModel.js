import mongoose, { model, Schema } from "mongoose"



const subCategory = new Schema ({
    name:{
        type: String,
        trim: true,
        required: true,
        unique: true,
        
    },
    slug :{
        type: String,
        lowercase: true 
    },
    category: {
        type :mongoose.Schema.ObjectId,
        ref: "Category",
        required: true
    }
},{
    timestamps :true
})


export const subCategoryModel = model ("subCategory", subCategory)