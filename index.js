const express = require("express") 
const {globalMiddleWare} = require("./middlewares/globalmiddlewares")
const {timestamp} = require("drizzle-orm/gel-core")
const productRoute = require("./routes/products.route.js")
const categoryRoute = require("./routes/category.route.js")

const app = express()
const PORT = 8000

app.use(globalMiddleWare)
app.use(express.json());

//========================Routes===========================================//

////////////    "/" homepage '/'  (health check)----------------------------------------//


app.get("/" , (req,res)=>{

    res.status(200).json({

     success : true ,
        message : "Product Store API",
        version : "1.0.0",
        endpoints : {
            health:"/health",
            books:"/api/v1/products",
            author:"/api/v1/category"

        }

    })

})

//------------------------"/health"------------------------------------------//
app.get("/health" , (req,res)=>{

    res.status(200).json({
           success:true,
        message:"Server is healthy",
        timestamp:new Date().toISOString()
    })

})


//=========================products routes=====================================//


app.use("/api/v1/products",productRoute)


//===========================category routes=================================//

app.use("/api/v1/category" , categoryRoute)



//=============================Listener=======================================//

app.listen(PORT,()=>{
    "server is running on port - 8000"
})
