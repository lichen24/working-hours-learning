import { z } from "zod";
import { Semester } from "@prisma/client";
import client from "../../db/prisma";

const id = z.string();
const isIntern = z.boolean();
const accepted = z.boolean();
const courseId = z.string();
const studentId = z.string();

export const getSemesterFromMonth = (month: number): Semester => {
  if (month >= 1 && month <= 4) {
    return "SPRING";
  } else if (month >= 5 && month <= 8) {
    return "SUMMER";
  } else {
    return "AUTUMN";
  }
};

export const createPlaybook = z.object({
  id,
  isIntern,
  accepted,
  courseId,
  studentId,
});
