import { z } from "zod";
import { userValidator } from "../users/user.validator";

const updateProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().uuid(),
    competenceTrackId: z.string().uuid(),
    enrollmentYear: userValidator.enrollmentYearValidator,
  }),
});

export const profileValidator = {
  updateProfileValidator,
};
