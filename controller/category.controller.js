const { eq,ilike,or } = require("drizzle-orm");
const db = require("../db/connection-db.js");
const categoryTable = require("../models/Category.model");
const productTable = require("../models/Products.model");


//==================================GET Category=====================================//
exports.getAllCategories =async(req,res)=>{

    try{
        // // Dummy data for categories
        // const categories = [
        //     { id: 1, name: "Fiction" },
        //     { id: 2, name: "Non-Fiction" },
        //     { id: 3, name: "Science" },
        //     { id: 4, name: "History" }
        // ];

 const {id,search} = req.query;
 
 const query = db.select().from(categoryTable);

 if(id){
    query.where(eq(categoryTable.id,id))
 }
else if(search){
    query.where(or(ilike(categoryTable.name, `%${search}%`),
            ilike(categoryTable.description, `%${search}%`),

        ))
}

const result = await query;
        res.status(200).json({
            success: true,
            message: "Categories fetched successfully",
            result: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
}


//=======================CREATE Category=============================================//

exports.createCategory = async(req,res)=>{

    const {name,description} =req.body

     const result = await db.insert(categoryTable).values({
        name:name,
        description:description
    }).returning()

    res.status(200).json({
        message: "category Created successfully",
        result:result
    })

}

//========================UPDATE Category============================================//

exports.updateCategoryById = async(req,res)=>{

    try{
    const {id} = req.params  //because /:id // using params

    const {name,description} = req.body

    const updateResponse = await db.update(categoryTable).set({ name, description })
        .where(eq(categoryTable.id, id))
            .returning();

        if (!updateResponse) {
            res.status(400).json({ message: "No fields to Update" })
        }


        res.json({
            message: "Category Id Updated Successfully",
            category: updateResponse[0]
        })
    }

    catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });


    }

}

//========================DELETE Category============================================//

exports.deleteCategoryById= async(req,res)=>{
    try{
        
        const {id} =req.params

        const products = await db.select().from(productTable).where(eq(productTable.categoryId,id))

        if(products.length > 0){
            return res.status(400).json({message:"cannot delete category with existing products, delete products first"})

        }

        const deleteCategory = await db.delete(categoryTable).where(eq(categoryTable.id,id)).returning();
        res.status(200).json({message:"Category Deleted Successfully!", deleteCategory})
    }

    catch(error){
        return res.status(500).json({
            message: "Error deleting category",
            error: error.message
        });
    }
}