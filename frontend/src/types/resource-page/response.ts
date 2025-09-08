export interface ResourcePageData {
  courseWise: {
    data: CourseWiseData[]
    courses: string[]
  }
  yearWise: {
    data: YearWiseData[]
    enrollmentYears: string[]
  }
}

export interface CourseWiseData {
  courseId: string
  name: string
  students: StudentData[]
}

export interface YearWiseData {
  name: string
  students: StudentData[]
}

export interface StudentData {
  id: string
  name: string
  applications: StudentApplicationData[]
  projects: StudentProjectData[]
  note: StudentNote
  course?: StudentCourseData
}

export interface StudentApplicationData {
  id: string
  status: string
  priority: number
  project: {
    id: string
    name: string
  }
}

export interface StudentProjectData {
  id: string
  name: string
}

export interface StudentNote {
  id: string
  note: string
}

export interface StudentCourseData {
  id: string
  name: string
}
