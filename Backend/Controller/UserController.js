const usersmodel = require("../Model/UsersModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const Signup = async (req, res) => {
    const { name, email, password } = req.body

    const exist = await usersmodel.findOne({ email })
    if (exist) return res.json({ msg: "User already exists" })

    const hash = await bcrypt.hash(password, 10)

    await usersmodel.create({ name, email, password: hash })

    res.json({ msg: "Signup successful" })
}

const Login = async (req, res) => {
    const { email, password } = req.body

    const user = await usersmodel.findOne({ email })
    if (!user) return res.json({ msg: "user not found" })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.json({ msg: "invalid password" })

    const token = jwt.sign(
        { id: user._id, role: user.role },
        "secretkey",
        { expiresIn: "1d" }
    )

    res.json({ msg: "Login successful", token })
}

module.exports = { Signup, Login }