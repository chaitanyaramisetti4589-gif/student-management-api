// Student API Project
require("dotenv").config()
const express= require("express")
const app= express()
const studentrouter= require("./Routes/routes")
const errorhandler=require("../StudentServer/middleware/errorhandler")
try
{
app.use(express.json())
const logger= require("../StudentServer/middleware/logger")
app.use("/students",studentrouter)
app.use(logger)
app.use(errorhandler)
app.listen( process.env.port,()=>
{
    console.log("Server is running on port 5000")
})
}
catch(error)
{
  console.log(error)
}