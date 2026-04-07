const Task = require("../Model/TaskModel")

const addTask = async (req, res) => {
  await Task.create(req.body)
  res.json({ msg: "Task added" })
}

const getTasks = async (req, res) => {
  const data = await Task.find()
  res.json(data)
}

const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id)
  res.json({ msg: "Deleted" })
}

const updateTask = async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body)
  res.json({ msg: "Updated" })
}

module.exports = { addTask, getTasks, deleteTask, updateTask }