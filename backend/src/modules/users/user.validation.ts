import { z } from "zod";

const firstName = z.string().min(2).max(50);
const lastName = z.string().min(2).max(50);
const email = z.string().email();
export const enrollmentYearValidator = z
  .number()
  // for e.g year must be 2023 - 8 so 2015
  .refine((year) => year >= new Date().getUTCFullYear() - 8)
  // You cannot set an enrollment year in the future
  .refine((year) => year <= new Date().getUTCFullYear());

const password = z
  .string()
  .max(40)
  // Minimum eight characters, at least one uppercase letter, one lowercase letter and one number
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/);

export const validator = {
  post: {
    body: z.object({
      firstName,
      lastName,
      email,
      enrollmentYear: enrollmentYearValidator,
      password,
    }),
  },
  patch: {
    body: z.object({
      firstName: firstName.optional(),
      lastName: lastName.optional(),
      email: email.optional(),
      password: password.optional(),
      bio: z.string().max(200).optional(),
    }),
  },
};


export const createUserValidation = z.object({
  firstName,
  lastName,
  email,
  enrollmentYear: enrollmentYearValidator,
  password,
});


export const updateUserValidation = z.object({
  body: z.object({
    firstName,
    lastName,
    email,
    enrollmentYear: enrollmentYearValidator,
    password,
  }),
});

export const userValidation = {
  createUserValidation,
  updateUserValidation,
}