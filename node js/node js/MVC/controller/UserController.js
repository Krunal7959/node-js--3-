const userModel = require("../model/usermodel")
const jwt = require('jsonwebtoken');


const addUSer = async (req, res) => {
    const data = await userModel.create(req.body)
    res.send(data)
}

const getUsers = async (req, res) => {
    const data = await userModel.find()
    res.send(data)
}

const updateUser = async (req, res) => {
    const data = await userModel.findByIdAndUpdate(req.params.id, req.body)
    res.send(data)
}

const deleteUser = async (req, res) => {
    const data = await userModel.findByIdAndDelete(req.params.id)
    res.send(data)
}

const login = async (req, res) => {
    const {username, password} = req.body
    const user = await userModel.findOne({username})
    if(!user) {
        res.send("User not found")
    }
    else if (user.password !== password) {
        res.send("Invalid password")
    }
    else {
        let payload = {
            username,
            password
        }
        const info = jwt.sign(payload, "secretkey")
        res.send(info)
    }
}

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization.split(" ")[1];
    const info = jwt.verify(token, "secretkey");
    console.log(info)
    return res.send(info)

}




module.exports = { addUSer, getUsers, updateUser, deleteUser, login, verifyToken }