import mongoose, { Schema, model, models } from "mongoose"

const ProductSchema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  specs: { type: Map, of: String },
  rating: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true },
  quantity: { type: Number, default: 10 },
  createdAt: { type: Date, default: Date.now },
})

const Product = models.Product || model("Product", ProductSchema)
export default Product
