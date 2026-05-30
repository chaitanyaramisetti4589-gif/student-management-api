function errorhandler(error,req,res,next)
{
    console.log(error)
    res.status(500).json(
        {
            success:false,
            error:"Internal Server Error"
        }
    )
 
}
module.exports=errorhandler