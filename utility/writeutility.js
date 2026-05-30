const fs= require("fs").promises
try{
async function writestudents(students)
{
     
    await fs.writeFile(
        "./data/studentsdata.json",
        JSON.stringify(
            students,
            null,
            2
        )
    )
}
module.exports=
{
    writestudents
}
}
catch(error)
{
    console.log(error)
}