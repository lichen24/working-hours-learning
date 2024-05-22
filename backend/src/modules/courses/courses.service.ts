interface Course {
  id: number;
  name: string;
}

let courses: Course[] = [
  { id: 1, name: "Course 1" },
  { id: 2, name: "Course 2" },
  { id: 3, name: "Course 3" },
];

const getAll = async () => {
  return courses;
};

const getById = async (id: number) => {
  return courses.find((course) => course.id === id);
};

const addCourse = async (newCourse: Omit<Course, "id">) => {
  const id = courses.length + 1;
  const courseWithId = { ...newCourse, id };
  courses.push(courseWithId);
  return courseWithId;
};

export const coursesService = {
  getAll,
  getById,
  addCourse,
};
