import path from "path";
import { Request, Response } from "express";
import { existsSync } from "fs";
import { RequestError } from "../../../utils/errors";
import { StatusCodes } from "http-status-codes";
import { PROJECT_LOGO_DIRECTORY } from "../../../db/upload";

const getProjectLogo = (req: Request<{ logoId: string }>, res: Response) => {
  const logoId = req.params.logoId;
  const filepath = path.join(PROJECT_LOGO_DIRECTORY, `${logoId}.webp`);

  if (!existsSync(filepath)) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Logo not found");
  }

  const header = {
    "Cache-Control": "max-age=28800",
    "Content-Type": "image/webp",
  };
  res.header(header).sendFile(filepath);
};

export const logoController = {
  getProjectLogo,
};
