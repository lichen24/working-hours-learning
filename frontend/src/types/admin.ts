export interface Student {
  id: string
  firstName: string
  lastName: string
  email: string
  isAvailable: boolean
  coursesOnStudent: {
    course: {
      name: string
    }
  }[]
  studentProfile: {
    hasGraduated: boolean
    studyTrack: {
      fullName: string
    }
  }
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  userGroup: string;
}

export interface Role {
  id: string;
  name: string;
  type: string; 
}

export interface Skill {
  id: string;
  name: string;
  type: string;
}

export interface CreateSkill {
  name: string;
  type: string;
}
