import express from "express"
import helmet from "helmet"
import cors from "cors"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import pool from "./infra/database.js";
import UserModel from "./models/UserModel.js"
import PostModel from "./models/PostModel.js"
import {signup, login} from "./routes/authRouter.js"

dotenv.config()
const server = express()
server.use(express.json())
server.use(cors())
server.use(helmet())
server.use('/api/auth', login)
server.use('/api/auth', signup)
server.use(cookieParser())
server.use(express.urlencoded({ extended: true }))

const port = process.env.PORT || 500

server.get('/', (req, res) => {
    return res.status(200).json({
        status: true,
        message: "Hello from de server"
    })
})


server.listen(port, () => {
    console.log("servidor funcionando muito bem!")
})