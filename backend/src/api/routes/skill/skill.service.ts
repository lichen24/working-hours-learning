import client from "../../../db/client";

/**
 * Retrieves all skills from the database.
 * @returns {Promise<Array>} All existing skills.
 */
export async function getAllSkills() {
  // Retrieve all skills from the database using the client
  const skills = await client.skill.findMany();

  // Return the retrieved skills
  return skills;
}
