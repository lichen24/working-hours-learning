# Creating modules

This document will go through the steps in creating modules for our backend. The backend is organized into different modules and possible sub-modules, each containing features specific to those modules.

You are **required** to write documentation for each route you complete. This will make sure you understand the code you have written, lessen errors and help new people get on board quicker.

**Always remember to register the route in index.ts file.**

Documentation guide can be found [here](./module_documentation_guide.md).

We have created a [module template](./module_doc_template.md) for easier module documentation.

## Folder structure

The following image is a good example on how to set up backend folder structure. There are no extra/unnecessary folders, and folders and files are not too nested. It is unavoidable to nest folders, but there should **never** be any unnecessary nesting. The same rules as in coding apply to folders as well, if you are planning to nest one step further, think if that is the most optimal.

![Folder structure](./folder_structures.png)

## Creating backend routes

These files create and handle the connections, data handling and data modifications between database and frontend.

By default the user needs to be logged in to access anything else other than login and register pages.

Use `unauthorized` when a user can also access and `forbidden` when its only related to `access rights`.

Below are links to guides for creating each file.

- [Controller](./routes_info/controller.md)
- [Routes](./routes_info/routes.md)
- [Service](./routes_info/service.md)
- [Validator](./routes_info/validator.md)
- [Utils](./routes_info/utils.md)

## Route structure in files

All the files are organized in the same way. The first function in `controller` and `service` has to be `getAll`, if it is used. Following that are all other `GET` functions, like `getById` and `get{X}ById`. After all the `GET` functions come `POST` functions. The last two are `PUT` and `DELETE`, in this order.

### Example

```tsx
// Function to get all courses
const getAll = async () => {
  const courses = await client.course.findMany()
  if (!courses.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No courses found!")
  }
  return courses
}

// Function to get course's by ID
const getById = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({ where: unique })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "course not found")
  }
  return course
}

// Function to get courses that a user is on by user's ID
const getCoursesByUserId = async (input: Prisma.CoursesOnStudentWhereInput) => {
  const courses = await client.coursesOnStudent.findMany({
    where: input,
    include: { course: true, student: true },
  })

  if (!courses.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No courses found for this student!"
    )
  }
  return courses
}

// Function to create a new course
const create = async (input: Prisma.CourseCreateInput) => {
  const existingCourse = await client.course.findUnique({
    where: { name: input.name, isActive: input.isActive },
  })

  if (existingCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Course with that name already exists!"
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
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Course with that ID not found!"
    )
  }

  await client.course.update({
    where: unique,
    data: input,
  })
}

// Function to delete course by it's ID as a teacher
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
```
