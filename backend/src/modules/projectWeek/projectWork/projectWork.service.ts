import client from "../../../db/client";
import { genSnowflake } from "../../../id";

async function createProjectWeek() {
    const result = await client.projectWeek.findMany()
    return result
}
