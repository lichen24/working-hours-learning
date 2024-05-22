import client from "../../db/prisma";

async function getAllSkills() {
  return await client.skill.findMany();
}

export const skillService = {
  getAllSkills,
};
