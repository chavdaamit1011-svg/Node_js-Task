const jwt = require("jsonwebtoken")

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization

    if (!token) return res.json({ msg: "No token" })

    try {
        const decoded = jwt.verify(token, "secretkey")
        req.user = decoded
        next()
    } catch (err) {
        res.json({ msg: "Invalid token" })
    }
}


const verifyAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.json({ msg: "Only admin allowed" })
    }
    next()
}

module.exports = { verifyToken, verifyAdmin }