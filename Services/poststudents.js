const readstudents=require("../utility/readutility")
const writestudents=require("../utility/writeutility")
async function studentswrite(body)
{
    const students = await readstudents.readstudents() 
    students.push(body)
    await writestudents.writestudents(students)
    return students
}
module.exports={
    studentswrite
}