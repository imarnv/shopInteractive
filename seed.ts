import dbConnect from "./lib/db"
import Product from "./lib/models/Product"
import { products } from "./lib/products"

async function seed() {
  try {
    await dbConnect()
    console.log("Connected to MongoDB")

    // Clear existing products
    await Product.deleteMany({})
    console.log("Deleted existing products")

    // Add quantity to static products
    const productsWithQuantity = products.map((p) => ({
      ...p,
      quantity: 10,
    }))

    await Product.insertMany(productsWithQuantity)
    console.log("Seeded products successfully")
    process.exit(0)
  } catch (error) {
    console.error("Seed error:", error)
    process.exit(1)
  }
}

seed()
