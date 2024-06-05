import { Request, Response } from "express"
import { existsSync } from "fs"
import { StatusCodes } from "http-status-codes"
import { toSvg } from "jdenticon"
import path from "path"
import { PROJECT_LOGO_DIRECTORY } from "../../../db/upload"
import { RequestError } from "../../../utils/errors"
import { logoService } from "./logo.service"

const getProjectLogo = async (
  req: Request<{ projectId: string }>,
  res: Response
) => {
  const project = await logoService.getProjectLogo({ id: req.params.projectId })

  if (!project.logoId) {
    const svgString = toSvg(project.id, 200)
    const header = {
      "Content-Type": "image/svg+xml",
    }
    return res.header(header).send(svgString)
  }

  const filepath = path.join(PROJECT_LOGO_DIRECTORY, `${project.logoId}.webp`)

  if (!existsSync(filepath)) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Logo not found")
  }

  const header = {
    "Cache-Control": "max-age=28800",
    "Content-Type": "image/webp",
  }

  res.header(header).sendFile(filepath)
}

export const logoController = {
  getProjectLogo,
}
