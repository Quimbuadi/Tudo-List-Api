import express from "express"
import {registrar, logar} from "../controllers/authController.js"

const router = express.Router()

const signup = router.post('/signup', registrar)
const login = router.post('/login', logar)

export {signup, login}