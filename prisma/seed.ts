import { PrismaClient } from '@prisma/client'
import type { CalculationInputs, CalculationResults } from '@shared-types'

const prisma = new PrismaClient()

// Simple password hashing for seed data (Better Auth will handle real passwords)
async function hashPassword(password: string): Promise<string> {
  // For seed data, we'll use a simple approach
  // In production, Better Auth handles password hashing
  return password
}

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

  // Seed users (accounts)
  const users = [
    {
      email: 'john.doe@example.com',
      name: 'John Doe',
      password: await hashPassword('password123'),
      role: 'user',
    },
    {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      password: await hashPassword('password123'),
      role: 'user',
    },
    {
      email: 'admin@example.com',
      name: 'Admin User',
      password: await hashPassword('admin123'),
      role: 'admin',
    },
  ]

  const createdUsers = []
  for (const userData of users) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: userData,
    })
    createdUsers.push(user)
  }

  console.log(`Seeded ${createdUsers.length} users`)

  // Seed groups
  const groups = [
    {
      name: 'Residential Projects',
      description: 'Residential HVAC load calculations',
      userId: createdUsers[0].id,
    },
    {
      name: 'Commercial Projects',
      description: 'Commercial HVAC load calculations',
      userId: createdUsers[1].id,
    },
  ]

  const createdGroups = []
  for (const groupData of groups) {
    const group = await prisma.group.create({
      data: groupData,
    })
    createdGroups.push(group)
  }

  console.log(`Seeded ${createdGroups.length} groups`)

  // Get climate references for calculations
  const atlantaClimate = await prisma.climateRef.findUnique({
    where: { zip_revision: { zip: '30301', revision: '2024.1' } },
  })

  const nyClimate = await prisma.climateRef.findUnique({
    where: { zip_revision: { zip: '10001', revision: '2024.1' } },
  })

  // Seed projects
  const projects = [
    {
      name: 'Small House - Atlanta',
      description: 'Single-family home in Atlanta, GA',
      userId: createdUsers[0].id,
      groupId: createdGroups[0].id,
    },
    {
      name: 'Medium Apartment - New York',
      description: 'Apartment unit in New York, NY',
      userId: createdUsers[1].id,
      groupId: createdGroups[1].id,
    },
    {
      name: 'Large Home - Atlanta',
      description: 'Large family home in Atlanta, GA',
      userId: createdUsers[0].id,
      groupId: createdGroups[0].id,
    },
  ]

  const createdProjects = []
  for (const projectData of projects) {
    const project = await prisma.project.create({
      data: projectData,
    })
    createdProjects.push(project)
  }

  console.log(`Seeded ${createdProjects.length} projects`)

  // Seed calculations with realistic data
  const calculations = []

  // Small house calculation
  if (atlantaClimate) {
    const smallHouseInputs: CalculationInputs = {
      location: {
        zip: '30301',
        climateRefId: atlantaClimate.id,
      },
      rooms: [
        { id: '1', name: 'Living Room', area: 400, height: 8, occupancy: 3 },
        { id: '2', name: 'Kitchen', area: 200, height: 8, occupancy: 2 },
        { id: '3', name: 'Bedroom 1', area: 150, height: 8, occupancy: 1 },
        { id: '4', name: 'Bedroom 2', area: 120, height: 8, occupancy: 1 },
      ],
      assemblies: {
        walls: [
          { id: 'w1', area: 200, rValue: 13, orientation: 'N' },
          { id: 'w2', area: 200, rValue: 13, orientation: 'S' },
          { id: 'w3', area: 150, rValue: 13, orientation: 'E' },
          { id: 'w4', area: 150, rValue: 13, orientation: 'W' },
        ],
        windows: [
          { id: 'win1', area: 20, shgc: 0.4, orientation: 'S' },
          { id: 'win2', area: 15, shgc: 0.4, orientation: 'N' },
          { id: 'win3', area: 12, shgc: 0.4, orientation: 'E' },
        ],
        roof: { area: 870, rValue: 30 },
        floor: { area: 870, rValue: 19 },
      },
      infiltration: {
        class: 'Average',
        airChangesPerHour: 0.5,
      },
      internalGains: {
        occupants: 4,
        lighting: 500,
        appliances: 800,
      },
      setpoints: {
        heating: 70,
        cooling: 75,
      },
    }

    const smallHouseResults: CalculationResults = {
      coolingBTUh: 18500,
      heatingBTUh: 15200,
      sensibleBTUh: 14800,
      latentBTUh: 3700,
      tonnage: 1.54,
      cfm: 616,
    }

    calculations.push({
      name: 'Small House Load Calculation',
      projectId: createdProjects[0].id,
      userId: createdUsers[0].id,
      version: 1,
      inputs: smallHouseInputs,
      results: smallHouseResults,
      climateRefId: atlantaClimate.id,
    })
  }

  // Medium apartment calculation
  if (nyClimate) {
    const mediumApartmentInputs: CalculationInputs = {
      location: {
        zip: '10001',
        climateRefId: nyClimate.id,
      },
      rooms: [
        { id: '1', name: 'Living Room', area: 500, height: 9, occupancy: 4 },
        { id: '2', name: 'Kitchen', area: 250, height: 9, occupancy: 2 },
        { id: '3', name: 'Bedroom 1', area: 200, height: 9, occupancy: 2 },
        { id: '4', name: 'Bedroom 2', area: 180, height: 9, occupancy: 1 },
        { id: '5', name: 'Bedroom 3', area: 150, height: 9, occupancy: 1 },
      ],
      assemblies: {
        walls: [
          { id: 'w1', area: 300, rValue: 19, orientation: 'N' },
          { id: 'w2', area: 300, rValue: 19, orientation: 'S' },
          { id: 'w3', area: 200, rValue: 19, orientation: 'E' },
          { id: 'w4', area: 200, rValue: 19, orientation: 'W' },
        ],
        windows: [
          { id: 'win1', area: 30, shgc: 0.4, orientation: 'S' },
          { id: 'win2', area: 20, shgc: 0.4, orientation: 'N' },
          { id: 'win3', area: 15, shgc: 0.4, orientation: 'E' },
          { id: 'win4', area: 15, shgc: 0.4, orientation: 'W' },
        ],
        roof: { area: 1280, rValue: 30 },
      },
      infiltration: {
        class: 'Tight',
        airChangesPerHour: 0.3,
      },
      internalGains: {
        occupants: 5,
        lighting: 800,
        appliances: 1200,
      },
      setpoints: {
        heating: 68,
        cooling: 74,
      },
    }

    const mediumApartmentResults: CalculationResults = {
      coolingBTUh: 24500,
      heatingBTUh: 28500,
      sensibleBTUh: 19600,
      latentBTUh: 4900,
      tonnage: 2.04,
      cfm: 816,
    }

    calculations.push({
      name: 'Medium Apartment Load Calculation',
      projectId: createdProjects[1].id,
      userId: createdUsers[1].id,
      version: 1,
      inputs: mediumApartmentInputs,
      results: mediumApartmentResults,
      climateRefId: nyClimate.id,
    })
  }

  // Large home calculation
  if (atlantaClimate) {
    const largeHomeInputs: CalculationInputs = {
      location: {
        zip: '30301',
        climateRefId: atlantaClimate.id,
      },
      rooms: [
        { id: '1', name: 'Living Room', area: 600, height: 10, occupancy: 5 },
        { id: '2', name: 'Kitchen', area: 300, height: 9, occupancy: 3 },
        { id: '3', name: 'Master Bedroom', area: 300, height: 9, occupancy: 2 },
        { id: '4', name: 'Bedroom 2', area: 200, height: 9, occupancy: 1 },
        { id: '5', name: 'Bedroom 3', area: 180, height: 9, occupancy: 1 },
        { id: '6', name: 'Bedroom 4', area: 150, height: 9, occupancy: 1 },
        { id: '7', name: 'Office', area: 150, height: 9, occupancy: 1 },
      ],
      assemblies: {
        walls: [
          { id: 'w1', area: 400, rValue: 19, orientation: 'N' },
          { id: 'w2', area: 400, rValue: 19, orientation: 'S' },
          { id: 'w3', area: 300, rValue: 19, orientation: 'E' },
          { id: 'w4', area: 300, rValue: 19, orientation: 'W' },
        ],
        windows: [
          { id: 'win1', area: 40, shgc: 0.4, orientation: 'S' },
          { id: 'win2', area: 30, shgc: 0.4, orientation: 'N' },
          { id: 'win3', area: 25, shgc: 0.4, orientation: 'E' },
          { id: 'win4', area: 25, shgc: 0.4, orientation: 'W' },
        ],
        roof: { area: 1880, rValue: 30 },
        floor: { area: 1880, rValue: 19 },
      },
      infiltration: {
        class: 'Tight',
        airChangesPerHour: 0.35,
      },
      internalGains: {
        occupants: 7,
        lighting: 1200,
        appliances: 1500,
      },
      setpoints: {
        heating: 70,
        cooling: 75,
      },
    }

    const largeHomeResults: CalculationResults = {
      coolingBTUh: 38500,
      heatingBTUh: 31200,
      sensibleBTUh: 30800,
      latentBTUh: 7700,
      tonnage: 3.21,
      cfm: 1284,
    }

    calculations.push({
      name: 'Large Home Load Calculation',
      projectId: createdProjects[2].id,
      userId: createdUsers[0].id,
      version: 1,
      inputs: largeHomeInputs,
      results: largeHomeResults,
      climateRefId: atlantaClimate.id,
    })

    // Add a version 2 for the large home
    calculations.push({
      name: 'Large Home Load Calculation - Updated',
      projectId: createdProjects[2].id,
      userId: createdUsers[0].id,
      version: 2,
      inputs: {
        ...largeHomeInputs,
        assemblies: {
          ...largeHomeInputs.assemblies,
          roof: { area: 1880, rValue: 38 }, // Better insulation
        },
      },
      results: {
        ...largeHomeResults,
        coolingBTUh: 36200,
        heatingBTUh: 28900,
      },
      climateRefId: atlantaClimate.id,
    })
  }

  // Create calculations
  for (const calcData of calculations) {
    await prisma.calculation.create({
      data: calcData,
    })
  }

  console.log(`Seeded ${calculations.length} calculations`)
  console.log('Seeding complete!')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

