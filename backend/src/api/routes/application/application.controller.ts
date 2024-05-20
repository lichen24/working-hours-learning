import { FastifyReply, FastifyRequest } from "fastify";
import { findUserById } from "../../utils/user";
import { bigint, z } from "zod";
import { validator } from "./application.validator";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { $Enums } from "@prisma/client";
import {
  createApplication,
  findApplicationByFilter,
  getProjectPositionsOpenCount,
  isUserInActiveCourse,
} from "./application.service";

// Define unique constraint names for error handling
const ROLE_ID_PROJECT_ID_UNIQUE_CONSTRAINT =
  "projects_applications_applicantId_roleId_projectId_key";

const PRIORITY_COURSE_ID_APPLICANT_ID_UNIQUE_CONSTRAINT =
  "projects_applications_priority_courseId_applicantId_key";

// Handler for GET request
export async function GET(req: FastifyRequest, reply: FastifyReply) {
  const query = req.query as z.infer<typeof validator.get.querystring>;
  const userId = BigInt(req.auth!.userId);

  const user = await findUserById(userId);

  if (!user) {
    return reply.code(404).send({ msg: "User not found." });
  }

  if (user.privilege === $Enums.Privilege.STUDENT) {
    return reply.code(403).send({
      msg: "You do not have the privilege required to use this action.",
    });
  }

  try {
    const result = await findApplicationByFilter({
      projectId: query.projectId ? BigInt(query.projectId) : undefined,
      roleId: query.roleId ? BigInt(query.roleId) : undefined,
      applicantId: query.applicantId ? BigInt(query.applicantId) : undefined,
      courseId: query.courseId ? BigInt(query.courseId) : undefined,
      enrollmentYear: query.enrollmentYear,
    });

    // TODO: Handle the result and send the response
  } catch (err) {
    return reply.code(500).send({ msg: "An unknown error has occurred." });
  }
}

// Handler for POST request
export async function POST(req: FastifyRequest, reply: FastifyReply) {
  const body = req.body as z.infer<typeof validator.post.body>;
  const userId = req.auth!.userId;

  const applicant = await findUserById(userId);

  if (!applicant) {
    return reply.code(404).send({ msg: "User not found." });
  }

  if (applicant.privilege !== "STUDENT") {
    return reply.code(403).send({
      msg: `You must be a student to use this action. Your current privilege level is ${applicant.privilege.toLowerCase()}.`,
    });
  }

  const { projectId, courseId, roleId, skillId } = body;

  const positionsOpen = await getProjectPositionsOpenCount(
    BigInt(projectId),
    BigInt(roleId)
  );

  if (positionsOpen === 0) {
    return reply
      .code(400)
      .send({ msg: "There are no open positions for this role." });
  }

  if (!(await isUserInActiveCourse(applicant.id, BigInt(courseId)))) {
    return reply.code(400).send({
      msg: 'Invalid "courseId". You must be in the course you are using as a reason to apply.',
    });
  }

  try {
    await createApplication(
      BigInt(projectId),
      applicant.id,
      BigInt(roleId),
      BigInt(skillId),
      BigInt(courseId),
      body.priority,
      body.body
    );

    // TODO: Send success response
  } catch (err) {
    if (!(err instanceof PrismaClientKnownRequestError)) {
      return reply.code(500).send({ msg: "An unknown error occurred." });
    }

    const errColumn = err?.meta?.field_name as string | undefined;

    if (err.code === "P2003" && errColumn?.endsWith("Id")) {
      const columnValue = body[errColumn as never];
      const columnName = errColumn;
      const columnNameNoId = columnName.substring(0, errColumn.length - 2);

      return reply.code(400).send({
        msg: `Invalid id in field "${columnName}". A ${columnNameNoId} with an id of "${columnValue}" could not be found.`,
      });
    }

    if (
      err.code === "P2002" &&
      err?.meta?.target === ROLE_ID_PROJECT_ID_UNIQUE_CONSTRAINT
    ) {
      return reply.code(400).send({
        msg: "You have already sent an application for this project and this role.",
      });
    }

    if (
      err.code === "P2002" &&
      err?.meta?.target === PRIORITY_COURSE_ID_APPLICANT_ID_UNIQUE_CONSTRAINT
    ) {
      return reply.code(400).send({
        msg: "You have already used this priority for this course.",
      });
    }
  }
}

// Handler for DELETE request
export async function DELETE(req: FastifyRequest, reply: FastifyReply) {
  // TODO: Implement DELETE functionality
}
