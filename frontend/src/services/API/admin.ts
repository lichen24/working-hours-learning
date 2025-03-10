import { API } from "../config"
import { Student, User, Role, Skill } from "../../types/admin"

export const getStudents = async (status: string) => {
  const response = await API<Student[]>(`/api/v1/user/admin/${status}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch ${status}.`)
    })
  return response
}

export const getUsers = async () => {
  const response = await API<User[]>(`/api/v1/user/admin/ACTIVE`) 
    .then(({ data }) => {
      return data;
    })
    .catch(() => {
      throw new Error(`Failed to fetch users.`);
    });
  return response;
};


export const getRoles = async () => {
  const response = await API<Role[]>(`/api/v1/role`)
    .then(({ data }) => {
      return data;
    })
    .catch(() => {
      throw new Error(`Failed to fetch roles.`);
    });
  return response;
};

export const getSkills = async () => {
  const response = await API<Skill[]>(`/api/v1/skills`)
    .then(({ data }) => {
      return data;
    })
    .catch(() => {
      throw new Error(`Failed to fetch skills.`);
    });
  return response;
};
