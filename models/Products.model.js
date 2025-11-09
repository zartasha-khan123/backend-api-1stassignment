const {pgTable,varchar,text,uuid,index}= require("drizzle-orm/pg-core")
const categoryTable = require("./Category.model")
const {sql} = require("drizzle-orm")


const productTable = pgTable("productListing", {


    id: uuid().defaultRandom().primaryKey(), 
    name:varchar().notNull(),
    description:text().notNull(),
    categoryId:uuid().notNull().references(()=>categoryTable.id)

},  (table)=>([index('name_index').using('gin', sql`to_tsvector('english', ${table.name})`),
]))


module.exports = productTable