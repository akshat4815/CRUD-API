import { Schema, model } from "mongoose";

const productSchema = new Schema({
    title: {
        required: true, 
        type: String,
        lowercase: true,
        trim: true
    },
    price: {
        required: true,
        type: Number
    },
    discount: {
        type: Number,
        default: 0
    }
}, {timestamps: true})

const ProductModel = model("Product" , productSchema)

export default ProductModel
