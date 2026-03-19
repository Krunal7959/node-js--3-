const express = require("express")
const { addUSer, getUsers, updateUser, deleteUser ,login ,verifyToken } = require("../controller/UserController")

const U_router = express.Router()

// ADD USER
U_router.post("/add", addUSer)

U_router.post("/login", login)

U_router.post("/verify", verifyToken)

// GET USERS
U_router.get("/get", getUsers)

// UPDATE USER
U_router.patch("/update/:id", updateUser)

// DELETE USER
U_router.delete("/delete/:id", deleteUser)

module.exports = U_router