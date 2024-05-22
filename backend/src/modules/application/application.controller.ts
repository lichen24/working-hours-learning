import { z } from "zod";
import { applicationValidator } from "./application.validator";
import { Privilege } from "@prisma/client";
import { Request, Response } from "express";
import userService from "../users/user.service";
import { RequestError } from "../../utils/errors";
import { applicationService } from "./application.service";
import { StatusCodes } from "http-status-codes";

async function getApplication(req: Request, res: Response) {
  const query = req.query as z.infer<
    typeof applicationValidator.getApplicationValidation
  >["query"];
  const user = await userService.get({ id: req.user!.userId });

  if (!user) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.");
  }

  if (user.privilege === Privilege.STUDENT) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You do not have the privilege required to use this action."
    );
  }

  // TODO: Handle the result and send the response
  const result = await applicationService.findApplicationByFilter({
    projectId: query.projectId,
    roleId: query.roleId,
    applicantId: query.applicantId,
    courseId: query.courseId,
    enrollmentYear: query.enrollmentYear,
  });
}

// Handler for POST request
async function createApplication(req: Request, res: Response) {
  const body = req.body as z.infer<
    typeof applicationValidator.createApplicationValidation
  >["body"];
  const applicant = await userService.get({ id: req.user!.userId });

  if (!applicant) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.");
  }

  if (applicant.privilege !== "STUDENT") {
    // TODO: This might be changed. Currently only students can create applications for projects but what about other roles?
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You must be a student to use this action."
    );
  }

  const { projectId, courseId, roleId, skillId } = body;

  const positionsOpen = await applicationService.getProjectPositionsOpenCount(
    projectId,
    roleId
  );

  if (positionsOpen === 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "There are no open positions for this role."
    );
  }

  const isUserInActiveCourse = await applicationService.isUserInActiveCourse(
    applicant.id,
    courseId
  );

  if (!isUserInActiveCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      'Invalid "courseId". You must be in the course you are using as a reason to apply.'
    );
  }

  await applicationService.createApplication(
    projectId,
    applicant.id,
    roleId,
    skillId,
    courseId,
    body.priority,
    body.body
  );

  res.sendStatus(StatusCodes.CREATED);
}

export const applicationController = {
  createApplication,
  getApplication,
};
