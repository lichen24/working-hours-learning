import * as fs from "fs/promises";
import path from "path";
import { PROJECT_LOGO_DIRECTORY } from "../db/upload";


export async function writeImageBuffer(
  buffer: Buffer,
  id: string
): Promise<void> {
  const filename = `${id}.webp`;
  const filepath = path.join(PROJECT_LOGO_DIRECTORY, filename);

  await fs.writeFile(filepath, buffer);
}
