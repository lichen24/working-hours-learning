import {
  languages,
  positions,
  projectStatuses,
  projectTypes,
  roles,
  technologies,
} from "../../../config/constants"
import { Project } from "../../../types/project"

export const searchAlgorithm3000 = (
  nameSearchValue: string,
  projects: Project[],
  sortingValues: string[],
  setMemberName: (value: string) => void
): Project[] => {
  let projectsToShow = projects

  // Remove all of the highlighted names
  setMemberName("")

  // Filter by project name
  if (nameSearchValue) {
    projectsToShow = projectsToShow.filter(({ name }) =>
      name.toLowerCase().includes(nameSearchValue.toLowerCase())
    )
    // If no project names are found, search by projectMembers names
    if (!projectsToShow.length) {
      projectsToShow = projects.filter(({ projectMembers }) =>
        projectMembers.some(({ firstName, lastName }) => {
          const name = `${firstName} ${lastName}`

          return name.toLowerCase().startsWith(nameSearchValue.toLowerCase())
        })
      )
      // Highlight the name of the member
      if (nameSearchValue.length > 2) {
        setMemberName(nameSearchValue)
      }
    }
  }

  // Filter by sorting values
  if (sortingValues.length) {
    sortingValues.forEach((value) => {
      if (projectStatuses.includes(value)) {
        projectsToShow = projectsToShow.filter(
          (project) => project.status.toLowerCase() === value.toLowerCase()
        )
      }

      if (positions.includes(value)) {
        projectsToShow = projectsToShow.filter((project) => {
          const positions = project.openPositionsOnProject.some(
            ({ count }) => count > 0
          )
            ? "Open positions"
            : "No open positions"
          positions.toLowerCase() === value.toLowerCase()
        })
      }

      if (projectTypes.includes(value)) {
        projectsToShow = projectsToShow.filter(
          (project) => project.type.toLowerCase() === value.toLowerCase()
        )
      }

      if (languages.includes(value)) {
        projectsToShow = projectsToShow.filter((project) =>
          project.languages.some(({ name }) => name === value)
        )
      }

      // Roles in project's open positions
      // Includes: For example, 'Backend Developer' will return true for 'Backend'
      if (roles.includes(value)) {
        projectsToShow = projectsToShow.filter(({ openPositionsOnProject }) =>
          openPositionsOnProject.some(({ role }) => role.includes(value))
        )
      }

      if (technologies.includes(value)) {
        projectsToShow = projectsToShow.filter((project) =>
          project.skillsInProject.includes(value)
        )
      }
    })

    projectsToShow = projectsToShow.filter(() => {
      let isProjectToShow = false

      sortingValues.forEach((value) => {
        if (
          projectStatuses.includes(value) ||
          positions.includes(value) ||
          projectTypes.includes(value) ||
          languages.includes(value) ||
          roles.includes(value) ||
          technologies.includes(value)
        ) {
          isProjectToShow = true
        }
      })

      return isProjectToShow
    })
  }

  return projectsToShow
}
