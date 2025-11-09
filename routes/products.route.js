const express = require("express")
const {getAllProducts , createProducts, updateProductById, deleteProductById}= require("../controller/product.controller")
const router = express.Router()
const{getProductsValidateMiddleware , createProductsValidateMiddleware, updateProductValidateMiddleware,deleteProductValidateMiddleware} = require("../middlewares/product.validateMiddleware")


//=============================   GET products   ================================================//
 //-----GET all products , by id , by title 
 //("/api/v1/products") ,
 //("/api/v1/products/:id"),
 //("/api/v1/products/title"),

 //---------/api/v1/products?search=products1
 //---------/api/v1/products?productid=123456
 //---------/api/v1/products?categoryid=1234567

router.get("/",getProductsValidateMiddleware ,getAllProducts)


//==================================Create Products =============================================//
//-------------------POST /api/v1/products ----------------------------//

router.post("/" ,createProductsValidateMiddleware,createProducts)


//=====================================Update Products =============================================//

//----------------------patch /api/v1/products/:id --------------------------//
//-------------------patch/api/v1/products/body --------------------------//

router.patch("/:id",updateProductValidateMiddleware,updateProductById)

//---------------------------------delete products ----------------------------------//
//-------------------delete/api/v1/products/:id --------------------------//

router.delete("/:id",deleteProductValidateMiddleware,deleteProductById)

module.exports = router;
