import { Request, Response } from "express";
import { z } from "zod";
import { profileValidator } from "./profile.validator";
import userService from "../users/user.service";
import { StatusCodes } from "http-status-codes";
import { RequestError } from "../../utils/errors";
import { profileService } from "./profile.service";

// Get profile by user ID
async function getProfileById(req: Request<{ userId: string }>, res: Response) {
  const userIdParam = req.params.userId;
  const userId = userIdParam ? userIdParam : req.user!.userId;

  const profile = await profileService.getFullProfile(userId);

  if (!profile) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Profile not found.");
  }

  res.json(profile);
}

// Create or modify profile
async function updateProfile(req: Request, res: Response) {
  const body = req.body as z.infer<
    typeof profileValidator.updateProfileValidator
  >["body"];
  const user = await userService.get({ id: req.user!.userId });

  if (!user) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.");
  }

  if (user.privilege !== "STUDENT") {
    // TODO: This might be changed. Every user can have a profile but only students can have their own profile.
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      'Only users with privilege "STUDENT" can have their own profile.'
    );
  }

  if (!user.isEmailConfirmed) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You need a confirmed email to create a profile."
    );
  }

  await profileService.createOrModifyProfile(user.id, {
    studyTrackId: body.studyTrackId,
    competenceTrackId: body.competenceTrackId,
    enrollmentYear: body.enrollmentYear,
    hasGraduated: false,
  });

  res.sendStatus(StatusCodes.OK);
}

export const profileController = {
  getProfileById,
  updateProfile,
};
