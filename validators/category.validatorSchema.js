
const { z } = require("zod");


//===========================GET validator Schema==============================================//
exports.getCategoryValidator = z.object({

    id:z.uuid().optional(),
    name:z.string().min(3).optional(),
    description:z.string().optional()

})

//===========================Create Validator Schema===========================================//

exports.createValidator = z.object({
    name: z.string({ required_error: "Name is required" }).min(3),
    description: z.string().optional()
})


//=========================== Update Validator  Schema    ===========================================//

// req.params.id
exports.updateValidatorId= z.object({
    id:z.uuid({message : "Invalid author ID format"}).optional(),

})

//req.body

exports.updateValidatorBody = z.object({
     name:z.string().optional(),
     description:z.string().optional()
})


//===========================Delete Validator Schema===========================================//

exports.deleteCategoryValidator = z.object({
    id:z.uuid({required_error:"Valid category id is required"})
})