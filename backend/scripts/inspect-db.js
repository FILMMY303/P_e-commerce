const { PrismaClient } = require('@prisma/client')

async function main() {
  const prisma = new PrismaClient()
  try {
    const tables = await prisma.$queryRawUnsafe('SHOW TABLES')
    console.log('Tables:')
    console.log(JSON.stringify(tables, null, 2))

    const targets = ['User', 'Product', 'Cart', 'Order', 'ProductOnCart', 'ProductOnOrder', 'Category', 'Image']
    for (const table of targets) {
      try {
        const columns = await prisma.$queryRawUnsafe(`SHOW COLUMNS FROM \`${table}\``)
        console.log(`\nColumns for ${table}:`)
        console.log(JSON.stringify(columns, null, 2))
      } catch (err) {
        console.log(`\nTable ${table} not available or inaccessible:`)
        console.log(err.message)
      }
    }
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
