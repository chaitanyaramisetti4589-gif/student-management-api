const express=require("express")
const app= express()
app.use(express.json())
const readstudents=require("../utility/readutility")
async function studentsfetchid(id)
{
       const data = await readstudents.readstudents()
          const student =
             data.find(data =>
                data.id == id
             )
         if(!student)
         {
            const error= new Error("Sorry Sir! maa deggara mevadhi data kanipinchadam okasari id correct ga chuddandiii")
            error.status=404
            throw error

         }
    return student
}
module.exports={
    studentsfetchid
}