interface ProjectProps {
  id: number
  projectName: string
  description: string
  languages: string[]
  projectStatus: string
  productOwner?: string
  positions: string
  projectType: string
  roles?: string[]
  participants?: [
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
  // Filter by project name (and participants names)
  let projectsToShow = projects

  setMemberName("")

  // Filter by project name (and participants names)
  if (nameSearchValue) {
    projectsToShow = projectsToShow.filter((project) =>
      project.projectName.toLowerCase().includes(nameSearchValue.toLowerCase())
    )
    // If no project names is found, search by participants names
    if (projectsToShow.length === 0) {
      // Search by participants names and setMemberName if the nameSearchValue is longer than 2 characters
      projectsToShow = projects.filter((project) =>
        project.participants
          ? project.participants.some((participant) => {
              if (
                participant.name
                  .toLowerCase()
                  .startsWith(nameSearchValue.toLowerCase())
              ) {
                if (nameSearchValue.length > 2) {
                  setMemberName(participant.name)
                }
                return true
              }
              return false
            })
          : false
      )
    }
  }

  // Filter by sorting values
  if (sortingValues.length > 0) {
    projectsToShow = projectsToShow.filter((project) => {
      let isProjectToShow = false
      sortingValues.forEach((value) => {
        console.log("Porject: ", project)
        console.log("Value: ", value)
        console.log("project langauge: ", project.languages)

        if (
          project.projectStatus === value ||
          project.technologies?.includes(value) ||
          // There can be only one language?
          project.languages[0] === value ||
          project.positions === value ||
          project.projectType === value ||
          // TODO: From open positions ???
          project.roles?.includes(value)
        ) {
          isProjectToShow = true
        }
      })
      return isProjectToShow
    })
  }
  return projectsToShow
}
