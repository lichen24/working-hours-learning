# **Service**

In `service` the most important imports are tables and client from `Prisma`, `StatusCodes` and `RequestError`. `Service` handles calls to the database. Functions here create new, update existing, delete and fetch data in the database.

## Service example

```typescript
import { StatusCodes } from "http-status-codes"
import { Prisma } from "@prisma/client"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

/**
 * Function to create a new course
 *
 * @param data - name, isActive, isInternship and required hours
 */
const create = async (data: Prisma.CourseCreateInput) => {
  const existingCourse = await client.course.findUnique({
    where: { name: data.name, isActive: data.isActive },
  })

  if (existingCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Course with that name already exists!"
    )
  }

  await client.course.create({
    data,
  })
}

/**
 * Function to update a course by it's ID
 *
 * @param unique - course's ID
 * @param data - name, isActive, requiredHours, isInternship
 */
const update = async (
  unique: Prisma.CourseWhereUniqueInput,
  data: Prisma.CourseUpdateInput
) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Course with that ID not found!"
    )
  }

  await client.course.update({
    where: unique,
    data: data,
  })
}

/**
 * Function to delete course by it's ID as a teacher
 *
 * @param unique - Course's ID
 */
const deleteCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No course found with that ID"
    )
  }

  await client.course.delete({
    where: unique,
  })
}

/**
 * Function to get all courses
 *
 * @returns - an array of course objects
 */
const getAll = async () => {
  const courses = await client.course.findMany()
  if (!courses.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No courses found!")
  }
  return courses
}

/**
 * Function to get course's by ID
 *
 * @param unique - course's ID
 * @returns - a course object
 */
const getById = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({ where: unique })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "course not found")
  }
  return course
}
```
