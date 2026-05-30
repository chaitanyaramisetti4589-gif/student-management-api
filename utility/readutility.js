const fs= require("fs").promises
try{
async function readstudents()
{
const data =
    await fs.readFile(
        "./data/studentsdata.json",
        "utf-8"
    )
return JSON.parse(data)
}
module.exports=
{
    readstudents
}
}
catch(error)
{
    console.log(error)
}
