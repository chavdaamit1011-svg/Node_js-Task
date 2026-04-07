const express = require("express")
const app = express()

const db = require("./Config/db")
const cors = require("cors")

app.use(cors())
app.use(express.json())

const userRoute = require("./Routes/UsersRoute")

const taskRoute = require("./Routes/TaskRoutes")

app.use("/task", taskRoute)

app.use("/user", userRoute)


app.listen(5555,()=>{
    console.log("server chalu");
})