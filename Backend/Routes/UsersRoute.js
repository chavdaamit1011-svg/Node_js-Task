const express = require("express")
const { Signup, Login } = require("../Controller/UserController")

const userRoute = express.Router()

userRoute.post("/signup", Signup)
userRoute.post("/login", Login)

module.exports = userRoute