function logger(req, res, next){

   res.status(200).json(
      {
      sucess: true,
      data: `${req.method} request received`
      }

   )

   next()

}

module.exports = logger