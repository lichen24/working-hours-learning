import { FastifyReply, FastifyRequest } from "fastify";
import { getAllSkills } from "./skill.service";

// Get all skills
export async function GET(req: FastifyRequest, reply: FastifyReply) {
  try {
    const skills = await getAllSkills();

    // Map skills to a simplified format
    const simplifiedSkills = skills.map((skill) => ({
      id: skill.id.toString(),
      name: skill.name,
      color: skill.color,
    }));

    return simplifiedSkills;
  } catch (err) {
    // Handle errors and return an error message
    reply.code(500);
    return { msg: "An unknown error occurred" };
  }
}

// Create a new skill
export async function POST(req: FastifyRequest, reply: FastifyReply) {
  // Add your code here to handle the creation of a new skill
}

// Update an existing skill
export async function PATCH(req: FastifyRequest, reply: FastifyReply) {
  // Add your code here to handle the update of an existing skill
}

// Delete a skill
export async function DELETE(req: FastifyRequest, reply: FastifyReply) {
  // Add your code here to handle the deletion of a skill
}
