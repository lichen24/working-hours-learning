# **Service**

In `service` the most important imports are tables and client from `Prisma`, `StatusCodes` and `RequestError`. `Service` handles calls to the database. Functions here create new, update existing, delete and fetch data in the database.

## Service example

```typescript
import { StatusCodes } from 'http-status-codes'
import { Prisma } from '@prisma/client'
import { client } from '../../db/prisma'
import { RequestError } from '../../utils/errors'

// Function to get all courses
const getAll = async () => {
  const courses = await client.course.findMany()
  if (!courses.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'No courses found!')
  }
  return courses
}

// Function to get course's by ID
const getById = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({ where: unique })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Course not found')
  }
  return course
}

// Function to create a new course
const create = async (input: Prisma.CourseCreateInput) => {
  const existingCourse = await client.course.findUnique({
    where: { name: input.name, isActive: input.isActive },
  })

  if (existingCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      'Course with that name already exists!'
    )
  }

  await client.course.create({
    data: input,
  })
}

// Function to update a course by it's ID
const update = async (
  unique: Prisma.CourseWhereUniqueInput,
  input: Prisma.CourseUpdateInput
) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Course not found!')
  }

  await client.course.update({
    where: unique,
    data: input,
  })
}

// Function to delete course by it's ID as an admin
const deleteCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'No course found')
  }

  await client.course.delete({
    where: unique,
  })
}
```
