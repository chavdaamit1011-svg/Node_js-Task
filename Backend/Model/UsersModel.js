const mongoose = require("mongoose")

const Modelschema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: {
        type: String,
        default: "user"
    }
})

const usersmodel = mongoose.model("Users", Modelschema)

module.exports = usersmodel