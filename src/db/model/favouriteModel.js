import mongoose, { model, Schema } from "mongoose"

const favouriteSchema = new Schema(
    {
        user: {
            type: mongoose.Schema.ObjectId,
            ref: "User",
            required: true
        },
        product: {
            type: mongoose.Schema.ObjectId,
            ref: "product",
            required: true
        }
    },
    {
        timestamps: true
    }
)


export const FavouriteModel = model("Favourite", favouriteSchema);