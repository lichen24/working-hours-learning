import fs from "fs/promises"
import path from "node:path"

export const UPLOAD_DIRECTORY = path.join(process.cwd(), "upload")

export const PROJECT_LOGO_DIRECTORY = path.join(UPLOAD_DIRECTORY, "projects")
export const USER_AVATAR_DIRECTORY = path.join(UPLOAD_DIRECTORY, "avatar")

export const createUploadDirectory = async () => {
  try {
    await fs.mkdir(PROJECT_LOGO_DIRECTORY, { recursive: true })
    await fs.mkdir(USER_AVATAR_DIRECTORY, { recursive: true })
  } catch (err) {
    console.error("Error creating upload directory", err)
    process.exit(-1)
  }
}
