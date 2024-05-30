import {
  projectStatuses,
  positions,
  projectTypes,
  languages,
  roles,
  technologies,
} from "../../../config/constants"

interface ProjectProps {
  id: string
  projectName: string
  description: string
  languages: string[]
  projectStatus: string
  productOwner?: string
  positions: string
  projectType: string
  roles?: string[]
  participants: [
    {
      id: number
      name: string
      role: string
      profileLink: string
      status: string
      assesed: string
    },
  ]
  technologies?: string[]
  dates: string[]
  openPositions?: [
    {
      position: string
      amount: number
      skills?: string[]
    },
  ]
}

export const searchAlgorithm3000 = (
  nameSearchValue: string,
  projects: ProjectProps[],
  sortingValues: string[],
  setMemberName: (value: string) => void
) => {
  let projectsToShow = projects

  // Remove all of the highlishted names
  setMemberName("")

  // Filter by project name
  if (nameSearchValue) {
    projectsToShow = projectsToShow.filter((project) =>
      project.projectName.toLowerCase().includes(nameSearchValue.toLowerCase())
    )
    // If no project names is found, search by participants names
    if (projectsToShow.length === 0) {
      projectsToShow = projects.filter((project) =>
        project.participants
          ? project.participants.some((participant) =>
              participant.name
                .toLowerCase()
                .startsWith(nameSearchValue.toLowerCase())
            )
          : false
      )
      // Highlight the name of the participant
      if (nameSearchValue.length > 2) {
        setMemberName(nameSearchValue)
      }
    }
  }

  // Filter by sorting values
  if (sortingValues.length > 0) {
    sortingValues.forEach((value) => {
      if (projectStatuses.includes(value)) {
        projectsToShow = projectsToShow.filter(
          (project) => project.projectStatus === value
        )
      }

      if (positions.includes(value)) {
        projectsToShow = projectsToShow.filter(
          (project) => project.positions === value
        )
      }

      if (projectTypes.includes(value)) {
        projectsToShow = projectsToShow.filter(
          (project) => project.projectType === value
        )
      }

      if (languages.includes(value)) {
        projectsToShow = projectsToShow.filter((project) =>
          project.languages.includes(value)
        )
      }

      // Roles in project's open positions
      // Includes: For example, 'Backend Developer' will return true for 'Backend'
      if (roles.includes(value)) {
        projectsToShow = projectsToShow.filter((project) =>
          project.openPositions
            ? project.openPositions.some((openPosition) => {
                if (openPosition.position.includes(value)) {
                  return true
                }
              })
            : false
        )
      }

      if (technologies.includes(value)) {
        projectsToShow = projectsToShow.filter((project) =>
          project.technologies ? project.technologies.includes(value) : false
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
