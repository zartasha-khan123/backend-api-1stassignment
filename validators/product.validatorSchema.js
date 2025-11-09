const {z} = require("zod")



//===========================GET validator Schema==============================================//
exports.getProductValidator = z.object({

     search:z.string().min(4).optional(),
     productId:z.uuid().optional(),
     categoryId:z.uuid().optional()
})


//===========================Create Validator Schema===========================================//


exports.createValidator = z.object({

    name:z.string({required_error:"Name is required",}).min(4),
    description:z.string({require_error:"Description is required"}),
    categoryId:z.uuid({require_error:"categoryId is required"})


})


////===========================Update Validator Schema===========================================//

//==================request.params.id
exports.updateValidatorId = z.object({
    id:z.uuid().optional()
})

//==================request.body

exports.updateValidatorBody = z.object({
    name:z.string().optional(),
    description:z.string().optional(),
    categoryId:z.uuid().optional()

})



//===========================Delete Validator Schema===========================================//

exports.deleteProductValidator = z.object({

    id:z.uuid({required_error:"Valid product id is required"})
})