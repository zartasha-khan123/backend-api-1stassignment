
const {getCategoryValidator, createValidator, updateValidatorId, updateValidatorBody,deleteCategoryValidator} = require("../validators/category.validatorSchema")


//=============================   GET categories validate middleware ================================================//
exports.getCategoriesValidateMiddleware = (req,res,next)=>{

    try{
    getCategoryValidator.parse(req.query)
    next()

    } catch (error){

      return res.status(400).json({message : "invalid request query parameter" , errors: error.issues})         

    }

}

//=============================   CREATE categories validate middleware ================================================//


exports.createCategoriesValidateMiddleware=(req,res,next)=>{
  try{

    createValidator.parse(req.body)
    next()
  }
  catch(error){
    res.status(400).json({message:"Invalid Request Body Parameters", errors : error.issues})
  }
}


//=============================  UPDATE categories validate middleware ================================================//


exports.updatecategoryValidateMiddleware = (req,res,next)=>{

  try{

    updateValidatorId.parse(req.params)
    updateValidatorBody.parse(req.body)
    next()
  }

  catch(error){
    res.status(400).json({message:"Invalid Request Body Parameters", errors : error.issues})
  }
}


//=============================  DELETE categories validate middleware ================================================//


exports.deleteCategoryValidateMiddleware = (req,res,next)=>{

  try{

    deleteCategoryValidator.parse(req.params)
    next()

  }

  catch(error){
    res.status(400).json({message:"Invalid Request Body Parameters", errors : error.issues})
  }
}