import fs from "fs/promises"; // Importing the fs module to work with the file system
import path from "path"; // Importing the path module to work with file paths
import { FastifyReply, FastifyRequest } from "fastify"; // Importing Fastify types for request and reply objects
import { PROJECT_LOGO_DIRECTORY } from "../../../../db/upload"; // Importing the PROJECT_LOGO_DIRECTORY constant from a specific file

// Handler for GET request
export async function GET(req: FastifyRequest, reply: FastifyReply) {
  // Construct the file path based on the logoId parameter
  const logoId = (req.params as any).logoId; // Extracting the logoId parameter from the request parameters
  const filepath = path.join(PROJECT_LOGO_DIRECTORY, `${logoId}.webp`); // Constructing the file path using the PROJECT_LOGO_DIRECTORY and logoId

  console.log(filepath); // Logging the file path to the console

  try {
    // Read the file asynchronously
    const file = await fs.readFile(filepath); // Reading the file content asynchronously

    // Set the response content type to image/webp
    reply.type("image/webp"); // Setting the response content type to image/webp

    // Set the cache control header to cache the image for 8 hours
    reply.header("Cache-Control", "max-age=28800"); // Setting the cache control header to cache the image for 8 hours

    return file; // Returning the file content as the response
  } catch (err) {
    // If the file is not found, set the response code to 404 and return an error message
    reply.code(404); // Setting the response code to 404 (Not Found)
    return { msg: "Logo not found." }; // Returning an error message as the response
  }
}
