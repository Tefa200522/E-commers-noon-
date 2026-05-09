import mongoose, { model, Schema } from "mongoose";

const CategorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

export const imageSetURL = (doc)=>{
 if (doc.image) {
    const imageUrl = `${process.env.BASE_URL}/categores/${doc.image}`
    doc.image = imageUrl
  }
}
// update, find, getAll
CategorySchema.post('init', (doc)=>{
  imageSetURL(doc)
})
//create
CategorySchema.post('save', (doc)=>{
  imageSetURL(doc)
})


export const CategoryModel = model("Category", CategorySchema);
