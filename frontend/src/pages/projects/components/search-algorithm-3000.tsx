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
  projects: Project[],
  sortingValues: string[],
  nameSearchValue: string,
  setMemberName: (value: string) => void
): Project[] => {
  let projectsToShow = projects

  // Remove all of the highlighted names
  setMemberName("")

  // --- Filter by project name ---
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

  // --- Filter by sorting values ---
  if (sortingValues.length) {
    sortingValues.forEach((value) => {
      if (projectStatuses.includes(value)) {
        projectsToShow = projectsToShow.filter(
          (project) => project.status.toLowerCase() === value.toLowerCase()
        )
      }

      if (positions.includes(value)) {
        projectsToShow = projectsToShow.filter(
          (project) =>
            (project.openPositionsOnProject.length > 0 &&
              value === "Open positions") ||
            (project.openPositionsOnProject.length === 0 &&
              value === "No open positions")
        )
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
  projectsToShow.sort((a, b) => {
    // Helper function to determine priority
    const getPriority = (project: Project) => {
      let priority = 0

      // Type: External before Internal
      if (project.type === "EXTERNAL") {
        priority += 0
      } else if (project.type === "INTERNAL") {
        priority += 10 // Internal has lower priority than External
      }

      // Status: UPCOMING, ONGOING, COMPLETED
      if (project.status === "UPCOMING") {
        priority += 0 // Highest priority
      } else if (project.status === "ONGOING") {
        priority += 1 // Medium priority
      } else if (project.status === "COMPLETED") {
        priority += 2 // Lowest priority for status
      }

      // Open positions: Projects with open positions should come first
      if (project.openPositionsOnProject.some(({ count }) => count > 0)) {
        priority -= 5 // Reduce priority value to push projects with open positions to the top
      }

      return priority
    }

    // Compare the projects by their calculated priority
    return getPriority(a) - getPriority(b)
  })

  return projectsToShow
}
