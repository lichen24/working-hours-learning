import fs from "fs/promises";
import path from "path";
import { FastifyReply, FastifyRequest } from "fastify";
import { PROJECT_LOGO_DIRECTORY } from "../../../../db/upload";

// Handler for GET request
export async function GET(req: FastifyRequest, reply: FastifyReply) {
  // Construct the file path based on the logoId parameter
  const logoId = (req.params as any).logoId;
  const filepath = path.join(PROJECT_LOGO_DIRECTORY, `${logoId}.webp`);

  console.log(filepath);

  try {
    // Read the file asynchronously
    const file = await fs.readFile(filepath);

    // Set the response content type to image/webp
    reply.type("image/webp");

    // Set the cache control header to cache the image for 8 hours
    reply.header("Cache-Control", "max-age=28800");

    return file;
  } catch (err) {
    // If the file is not found, set the response code to 404 and return an error message
    reply.code(404);
    return { msg: "Logo not found." };
  }
}
