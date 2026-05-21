const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log(`Start seeding ...`)

  // Create an admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@kynaraa.com' },
    update: {},
    create: {
      email: 'admin@kynaraa.com',
      name: 'Admin User',
      role: 'ADMIN',
      password: 'hashedpassword_admin123',
      emailVerified: true,
    },
  })
  console.log(`Created admin user with id: ${admin.id}`)

  // Create a category
  const category = await prisma.category.upsert({
    where: { slug: 'skincare' },
    update: {},
    create: {
      name: 'Skincare',
      slug: 'skincare',
      description: 'All skincare products',
    },
  })
  console.log(`Created category with id: ${category.id}`)

  // Create a product
  const product = await prisma.product.upsert({
    where: { slug: 'radiance-serum' },
    update: {},
    create: {
      name: 'Radiance Serum',
      slug: 'radiance-serum',
      description: 'A brightening serum for all skin types.',
      shortDescription: 'Brightening serum',
      price: 1500,
      sku: 'SKU-RAD-001',
      stock: 50,
      categoryId: category.id,
      skinTypes: ['All', 'Oily', 'Dry'],
      images: [],
    },
  })
  console.log(`Created product with id: ${product.id}`)

  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
