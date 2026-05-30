function validstudent(req,res,next)
{
    const student= req.body
    if(!student || !student.name || !student.age || !student.course)
    {
        const error= new Error("Aree beyteyyy manchiga kalliulu lekunda entry chey!!!")
        error.status=400
        throw error
    }
    next()
}
module.exports=validstudent