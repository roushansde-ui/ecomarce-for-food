import express from "express"
import cors from "cors"
import dotenv from "dotenv"

// Initialize dotenv at the top
dotenv.config()

import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"

// App Config
const app = express()
const port = process.env.PORT || 4000

// Middleware
app.use(express.json())
app.use(cors())

// DB Connection
connectDB()

// API Endpoints
app.use("/api/food", foodRouter)

app.get("/", (req, res) => {
  res.send("API WORKING")
})

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`)
})