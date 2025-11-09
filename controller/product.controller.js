const { sql , eq} = require("drizzle-orm")
const db = require("../db/connection-db.js")
const productTable = require("../models/Products.model")
const categoryTable = require("../models/Category.model.js")

exports.getAllProducts= async (req,res)=>{

    try{
     
        const { search , productId , categoryId} = req.query

        let query =  db.select().from(productTable)


        //search by (name)

        if(search){
               query = query.where(sql `to_tsvector('english', ${productTable.name}) @@ plainto_tsquery('english', 
            ${search})`)
        }

    //search by id (productId)

    if(productId){
        query= query.where(eq(productTable.id, productId))
    }
   
    //search by id (categoryId)

    if(categoryId){
        query= query.where(eq(productTable.categoryId, categoryId))
    }

    const result = await query

   return res.status(200).json({message:"Products fetched successfully" , result : result})

    }

     catch(error){
        console.log("Error fetching products:", error);
        return res.status(500).json({ message: "Server Error"})
     }
}


//=========================Create Products =============================================//

exports.createProducts = async (req,res)=>{

try{

       const{name ,description , categoryId}=req.body

       const categoryExists = await db.select().from(categoryTable).where(eq(categoryTable.id, categoryId)).limit(1)
    
     if(categoryExists.length === 0 ){
        return response.status(400).json({message:"Category does not exist"})
     }


     const result =  await db.insert(productTable).values({
        name:name,
        description:description,
        categoryId:categoryId
       }).returning()

       return res.status(201).json({
         message:"Product Created Successfully",
         result:result
       })

}

 catch(error){
        console.log("Error fetching products:", error);
        return res.status(500).json({ message: "Server Error", error: error.message })
     }
}

//===========================================UPDATE=====================================//


// exports.updateProductById = async (req,res)=>{

//      try {
//         const updateById = req.params.id

//         const { name, description, categoryId } = req.body







//         const updateResponse = await db.update(productTable).set({ name, description, categoryId })
//             .where(eq(productTable.id, updateById))
//             .returning();

//         if (!updateResponse) {
//             res.status(400).json({ message: "Product not found" })
//         }


//         res.json({
//             message: "Product Updated Successfully",
//             product: updateResponse[0]
//         })
//     }
//     catch (error) {
//         return res.status(500).json({
//             message: "Server Error",
//             error: error.message
//         });


//     }

// }


exports.updateProductById = async (req, res) => {
    try {
        const updateById = req.params.id;
        const { name, description, categoryId } = req.body;

        // 1️⃣ Check if product exists
        const productExists = await db
            .select()
            .from(productTable)
            .where(eq(productTable.id, updateById))
            .limit(1);

        if (productExists.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        // 2️⃣ Check if category exists (only if categoryId provided)
        if (categoryId) {
            const categoryExists = await db
                .select()
                .from(categoryTable)
                .where(eq(categoryTable.id, categoryId))
                .limit(1);

            if (categoryExists.length === 0) {
                return res.status(400).json({ message: "Category does not exist" });
            }
        }

        // 3️⃣ Update the product
        const updateResponse = await db
            .update(productTable)
            .set({ name, description, categoryId })
            .where(eq(productTable.id, updateById))
            .returning();

        return res.status(200).json({
            message: "Product Updated Successfully",
            product: updateResponse[0],
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message,
        });
    }
};



//================================delete Product=====================================//

exports.deleteProductById= async (req, res) => {

    try{
        
    const deleteId = req.params.id
    const deleteProduct = await db.delete(productTable).where(eq(productTable.id, deleteId)).returning();


    if(!deleteProduct.length === 0 ){
        return res.status(404).json({message:"Product not found"})
    }


    res.status(200).json({ message: "Product Deleted Successfully!", deleteProduct })

    }


    catch(error){
        
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }


}


