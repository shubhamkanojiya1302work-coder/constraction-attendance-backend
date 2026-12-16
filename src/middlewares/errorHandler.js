// replace console.error(err) with:
//   req.log.error({ err }, "unhandled error")

export const notFound= (req,res)=>{
    res.status(404).json({ message: `Route not found: ${req.originalUrl}` })

}

export const errorHandler = (err, req, res, next) =>{
    // console.log(err);
    req.log.error({err},"unhandled error")
    const status = err.status || 500;
    // Hide internal details (e.g. database errors) from the client
    const message = status >= 500 ? "Internal server error" : err.message;
    res.status(status).json({ message });

}
