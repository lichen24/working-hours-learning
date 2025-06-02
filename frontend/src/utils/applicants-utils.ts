import { ExtendedApplicant } from "@/types/user/response"

export const filterApplicants = (
  applicants: ExtendedApplicant[],
  searchTerm: string,
  selectedFilters: string[],
  viewMode: "course" | "year"
): ExtendedApplicant[] => {
  return applicants.filter((applicant) => {
    const fullName =
      `${applicant.firstName} ${applicant.lastName}`.toLowerCase()
    if (searchTerm && !fullName.includes(searchTerm.toLowerCase())) return false
    if (selectedFilters.length > 0) {
      if (viewMode === "course") {
        const courseValue = applicant.course
          ? applicant.course
          : "Not on a course"
        return selectedFilters.includes(courseValue)
      } else {
        const year = applicant.appliedAt
          ? applicant.appliedAt.getFullYear()
          : undefined
        return year ? selectedFilters.includes(String(year)) : false
      }
    }
    return true
  })
}
