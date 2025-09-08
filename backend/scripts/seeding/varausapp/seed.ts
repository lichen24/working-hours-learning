import { client } from "../../../src/db/prisma"
import { generateReservables } from "../varausapp-data.ts"

async function main() {
  // Create varausApp
  await createVarausappData()
}

const createVarausappData = async () => {
  // Call a function that creates the required varausApp related information
  await client.reservable.createMany({
    data: generateReservables(),
  })

  console.log("Created VarausApp reservables")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await client.$disconnect()
  })
