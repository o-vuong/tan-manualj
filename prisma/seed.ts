import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Seed default climate references
  const atlantaClimate = await prisma.climateRef.upsert({
    where: {
      zip_revision: {
        zip: '30301',
        revision: '2024.1',
      },
    },
    update: {},
    create: {
      zip: '30301',
      city: 'Atlanta',
      state: 'GA',
      revision: '2024.1',
      variables: {
        designHeatDBF: 21,
        designCoolDBF: 92,
        designCoolWB: 75,
        designHeatWindspeed: 10.5,
        designCoolWindspeed: 7.5,
        designCoolCoincidentWB: 75,
      },
    },
  })

  // Seed material constants
  const materialConstants = [
    {
      name: 'R-13',
      value: 13,
      units: 'ft²·°F·h/BTU',
      description: 'Standard wall insulation R-value',
      category: 'insulation',
    },
    {
      name: 'R-19',
      value: 19,
      units: 'ft²·°F·h/BTU',
      description: 'Standard wall insulation R-value',
      category: 'insulation',
    },
    {
      name: 'R-30',
      value: 30,
      units: 'ft²·°F·h/BTU',
      description: 'Standard roof insulation R-value',
      category: 'insulation',
    },
    {
      name: 'SHGC-0.4',
      value: 0.4,
      units: 'dimensionless',
      description: 'Standard window solar heat gain coefficient',
      category: 'window',
    },
  ]

  for (const material of materialConstants) {
    await prisma.materialConstant.upsert({
      where: {
        name: material.name,
      },
      update: {},
      create: material,
    })
  }

  console.log('Seeded climate references and material constants')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

