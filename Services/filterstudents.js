const express=require("express")
const app= express()
app.use(express.json())
const readstudents=require("../utility/readutility")
async function filterstudents(course)
{
       const data =
       await readstudents.readstudents()
       const filtered =
       data.filter(student =>
          student.course === course
       )
    return filtered
}
module.exports={
    filterstudents
}