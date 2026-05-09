import mongoose, { model, Schema } from "mongoose"


const coponSchema = new Schema({
    name:{
        type :String,
        required : true,
        unique :true
    },
    expire :{
        type :Date,
        required :true
    },
    discount :{
        type :Number,
        required :true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
    }
},{
    timestamps :true
})


export const coponModel = model("copon", coponSchema)