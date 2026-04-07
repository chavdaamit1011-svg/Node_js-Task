const express = require("express")
const router = express.Router()

const {
  addTask,
  getTasks,
  deleteTask,
  updateTask
} = require("../Controller/TaskController")

const { verifyToken, verifyAdmin } = require("../middleware/auth")


router.get("/", verifyToken, getTasks)


router.post("/add", verifyToken, verifyAdmin, addTask)
router.delete("/delete/:id", verifyToken, verifyAdmin, deleteTask)
router.put("/update/:id", verifyToken, verifyAdmin, updateTask)

module.exports = router