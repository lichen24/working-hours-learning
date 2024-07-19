import { useEffect, useState } from "react"
import { StaffProfileWithRole } from "../../../types/StaffProps"

export const useFilteredStaff = (
  staff: StaffProfileWithRole,
  nameSearchValue: string
) => {
  //Use to search staff by name
  const [staffShowing, setStaffShowing] = useState<StaffProfileWithRole>(staff)
  useEffect(() => {
    const filteredStaff: StaffProfileWithRole = {
      teachers: staff.teachers.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      projectManager: staff.projectManager.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      developers: staff.developers.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      designers: staff.designers.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      mentors: staff.mentors.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      //TODO: add for qa and some
      qa: [],
      some: [],
    }
    setStaffShowing(filteredStaff)
  }, [nameSearchValue, staff])

  const getStaffCount = (staff: StaffProfileWithRole) => {
    return (
      staff.teachers.length +
      staff.projectManager.length +
      staff.developers.length +
      staff.designers.length +
      staff.mentors.length
      //TODO add qa and some
    )
  }
  const staffCount = getStaffCount(staffShowing)
  return { staffShowing, staffCount }
}
