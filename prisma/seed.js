const { PrismaClient } = require("@prisma/client")
const fs = require("fs")
const path = require("path")

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting database seed...")

  try {
    // Read and execute the SQL seed file
    const seedSQL = fs.readFileSync(path.join(__dirname, "seed.sql"), "utf8")

    // Split by semicolon and filter out empty statements
    const statements = seedSQL
      .split(";")
      .map((statement) => statement.trim())
      .filter((statement) => statement.length > 0 && !statement.startsWith("--"))

    // Execute each statement
    for (const statement of statements) {
      if (statement.trim()) {
        await prisma.$executeRawUnsafe(statement)
      }
    }

    console.log("✅ Database seeded successfully!")
  } catch (error) {
    console.error("❌ Error seeding database:", error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
