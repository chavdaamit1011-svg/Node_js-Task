const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017/NodejsExam")

const db = mongoose.connection

db.on("connected",()=>{
    console.log("Mongodb connected");
})

module.exports = db