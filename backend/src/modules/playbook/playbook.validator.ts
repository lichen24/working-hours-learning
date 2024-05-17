import { z } from "zod";
import { Semester } from  "@prisma/client";

const id = z.string();
const isIntern = z.boolean();
const semester = z.nativeEnum(Semester);
const accepted = z.boolean();
const courseId = z.string();
const studentId = z.string();


export const createPlaybook = z.object({
  id,
  semester,
  isIntern,
  accepted,
  courseId,
  studentId,
});