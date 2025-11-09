const express = require("express");
const { getAllCategories , createCategory, updateCategoryById, deleteCategoryById} = require("../controller/category.controller");
const {getCategoriesValidateMiddleware, createCategoriesValidateMiddleware,updatecategoryValidateMiddleware,deleteCategoryValidateMiddleware}= require("../middlewares/category.validateMiddleware")
const router = express.Router();




router.get("/",getCategoriesValidateMiddleware ,getAllCategories); // GET /api/v1/category


router.post("/" ,createCategoriesValidateMiddleware ,createCategory)


router.patch("/:id",updatecategoryValidateMiddleware ,updateCategoryById); // PATCH /api/v1/category/:id 

router.delete("/:id",deleteCategoryValidateMiddleware ,deleteCategoryById); // DELETE /api/v1/category/:id

module.exports = router; // ⚠ Make sure you export the router
