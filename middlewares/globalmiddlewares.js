
exports.globalMiddleWare = (req,res,next)=>{
    console.log(`🕓 Date : ${new Date().toISOString()} 
    - Method :  ${req.method} - Path : ${req.path}`);
    next()
}
