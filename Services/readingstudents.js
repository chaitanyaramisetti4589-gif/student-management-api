const readstudents=require("../utility/readutility")
async function studentsget()
{
    const students = await readstudents.readstudents() 
    return students
}
module.exports=studentsget