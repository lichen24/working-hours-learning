import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { studentProfileService } from "./studentProfile.service";

const getStudentProfileByUserId = async (req: Request, res: Response) => {
  const studentProfile = await studentProfileService.getStudentProfileByUserId(
    req.params.userId
  );

  res.json(studentProfile);
};

const createOrModifyStudentProfile = async (req: Request, res: Response) => {
  await studentProfileService.createOrModifyStudentProfile(
    req.params.userId,
    req.body
  );

  res.sendStatus(StatusCodes.OK);
};

export const studentProfileController = {
  getStudentProfileByUserId,
  createOrModifyStudentProfile,
};
