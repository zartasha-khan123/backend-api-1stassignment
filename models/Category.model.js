const { varchar , pgTable, uuid,text} = require("drizzle-orm/pg-core");



// Category table ka definition
// Yeh table categories ko represent karega

const categoryTable = pgTable("categories", {

    id:uuid().primaryKey().defaultRandom(),
    name:varchar({length:100}).notNull(),
    description:text().notNull()
})
     

module.exports = categoryTable