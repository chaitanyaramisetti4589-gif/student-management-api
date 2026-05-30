const express = require("express")
const router = express.Router()
const fs = require("fs")
const validstudent=require("../middleware/validatestudent")
const readstudents=require("../utility/readutility")
const writestudents=require("../utility/writeutility")
const studentfilter=require("../Services/filterstudents.js")
const studentid=require("../Services/studentbyid.js")
const studentswriting=require("../Services/poststudents.js")
const gettingstudents=require("../Services/readingstudents.js")
const authmiddleware=require("../middleware/authmiddleware.js")
const jwt=require("jsonwebtoken")
router.get("/", authmiddleware,async (req,res,next) => {
   try{
   if(req.query.course)
   {
   const course = req.query.course
   const filtered=await studentfilter.filterstudents(course)
   res.status(200).json({
        success: true,
   message:
   "Students filtered successfully",
   data: filtered

      })
   
   }
   else
   {
   const data = await gettingstudents()
   res.status(200).json({
        success: true,
   message:
   "Students fetched successfully",
   data: data

      })

   }
}
catch(error)
{
   next(error)
}
})
router.get("/protected",authmiddleware,(req,res)=>
{
 res.status(200).json({

         success:true,

         user:req.user
})
}
)
router.get("/:id",authmiddleware,async(req, res,next) => {
   try{
   const id= req.params.id
   const student= await studentid.studentsfetchid(id)
   res.status(200).json({
        success: true,
   message:
   "Student fetched successfully by id",
   data: student

      })
   }
   catch(error)
   {
      next(error)
   }
})
router.post("/",validstudent,async(req, res,next) => {
   try{
   const body= req.body
   const student= await studentswriting.studentswrite(body)
    res.status(201).json(
      {
        success: true,
   message:
   "Student written successfully",
   data: body

      }
    )
   }
   catch(error)
   {
      next(error)
   }

})
router.post("/login",(req,res)=>
{
   const user=req.body
   const token=jwt.sign(
      {
         username:user.username
      },
      process.env.JWT_SECRET,
      {
         expiresIn: "1h"
      }
   )
   res.json(
      {
         success:true,
         token:token
      }
   )
})
module.exports = router
