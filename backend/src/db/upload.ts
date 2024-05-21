import path from "node:path";
import fs from "fs/promises";

export const UPLOAD_DIRECTORY = path.join(process.cwd(), "upload");

export const PROJECT_LOGO_DIRECTORY = path.join(UPLOAD_DIRECTORY, "projects");
export const USER_AVATAR_DIRECTORY = path.join(UPLOAD_DIRECTORY, "avatar");

export async function createUploadDirectory() {
  try {
    await fs.mkdir(PROJECT_LOGO_DIRECTORY, { recursive: true });
    await fs.mkdir(USER_AVATAR_DIRECTORY, { recursive: true });
  } catch (err) {
    process.exit(-1);
  }
}
