import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Seed default climate references
  const climateRefs = [
    {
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
    {
      zip: '10001',
      city: 'New York',
      state: 'NY',
      revision: '2024.1',
      variables: {
        designHeatDBF: 10,
        designCoolDBF: 88,
        designCoolWB: 73,
        designHeatWindspeed: 12.0,
        designCoolWindspeed: 8.0,
        designCoolCoincidentWB: 73,
      },
    },
    {
      zip: '90210',
      city: 'Beverly Hills',
      state: 'CA',
      revision: '2024.1',
      variables: {
        designHeatDBF: 45,
        designCoolDBF: 95,
        designCoolWB: 72,
        designHeatWindspeed: 8.0,
        designCoolWindspeed: 6.0,
        designCoolCoincidentWB: 72,
      },
    },
  ]

  for (const climate of climateRefs) {
    await prisma.climateRef.upsert({
      where: {
        zip_revision: {
          zip: climate.zip,
          revision: climate.revision,
        },
      },
      update: {},
      create: climate,
    })
  }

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

