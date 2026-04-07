const mongoose = require("mongoose")

const TaskSchema = new mongoose.Schema({
    title: String,
    description: String,
})

const TaskModel = mongoose.model("Task", TaskSchema)

module.exports = TaskModel