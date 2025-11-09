
const {getProductValidator,createValidator, updateValidatorId,updateValidatorBody,deleteProductValidator } = require("../validators/product.validatorSchema")

//=============================   GET products validate middleware ================================================//


exports.getProductsValidateMiddleware =(req,res,next)=>{


    try{
         getProductValidator.parse(req.query)
         next()
    }

    catch (error){

      return res.status(400).json({message : "invalid request query parameter" , errors: error.issues})

    }
}


//=============================   CREATE products validate middleware ================================================//


exports.createProductsValidateMiddleware = (req,res,next)=>{

    try{
  createValidator.parse(req.body)
  next()
    }

    catch(error){
        res.status(400).json({message:"Invalid Resquest Body Parameters", errors : error.issues})
    }
}

//============================= Update products validate middleware ================================================//

exports.updateProductValidateMiddleware = (req,res,next)=>{
  try{

    updateValidatorId.parse(req.params)
    updateValidatorBody.parse(req.body)
    next()
  }

  catch(error){
           res.status(400).json({message:"Validation Failed", errors : error.issues})

  }
}

//============================= Delete products validate middleware ================================================//


exports.deleteProductValidateMiddleware =(req,res,next)=>{

  try{

    deleteProductValidator.parse(req.params)
    next()

  }

  catch(error){
   res.status(400).json({message:"Validation Failed", errors : error.issues})
  }
}


