import { model, Schema } from "mongoose";


export const brandSchema = new Schema({
    name:{
        type :String,
        required: true,
        unique: true
    },
    slug:{
        type :String,
        lowercase: true
    },
    image:{
        type :String
    },
},{
    timestamps: true
})

export const imageURLBrand = (doc)=>{
 if (doc.image) {
    const imageUrl = `${process.env.BASE_URL}/brand/${doc.image}`
    doc.image = imageUrl
  }
}
// update, find, getAll
brandSchema.post('init', (doc)=>{
  imageURLBrand(doc)
})
//create
brandSchema.post('save', (doc)=>{
  imageURLBrand(doc)
})


export const BrandModel = model("brand",brandSchema)