// /projects/$projectId
// project gate 2.0

export const projectGate2 = {
  id: 1,
  projectName: "Project Gate 2.0",
  description:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  projectStatus: "Ongoing",
  positions: "No open positions",
  projectType: "Internal",
  languages: ["English"],
  // New field
  productOwner: "Matti Meikäläinen",
  participants: [
    {
      id: 1,
      name: "Tauno Ykkönen",
      role: "Project Manager",
      profileLink: "profileLink1",
      // New field
      status: "Active",
      assesed: "linkToAssesment1",
    },
    {
      id: 2,
      name: "Liisa Kakkonen",
      role: "Frontend Developer",
      profileLink: "profileLink2",
      status: "Active",
      assesed: "linkToAssesment2",
    },
    {
      id: 3,
      name: "Toni Kolmonen",
      role: "Backend Developer",
      profileLink: "profileLink3",
      status: "Active",
      // Link to view the assesment ???
      assesed: null,
    },
    // New field - fetching /projects do not get the formers ??
    // Because might be a long list...
    {
      id: 4,
      name: "Maija Nelonen",
      role: "UX Designer",
      profileLink: "profileLink4",
      status: "Former",
      // Link to view the assesment ???
      assesed: null,
    },
  ],
  technologies: [
    "React",
    "Figma",
    "TypeScript",
    "Node.js",
    "MariaDB",
    "MySQL",
    "Prisma",
  ],
  // New field
  dates: {
    startDate: "2021-01-01",
    endDate: "2021-12-31",
    deadline: "2021-12-31",
  },
  // New field
  openPositions: {
    "Project Manager": {
      amount: 0,
      description: "",
      requirements: [],
    },
    "Frontend Developer": {
      amount: 3,
      description:
        "We are looking for new frontend developers to join our team.",
      requirements: ["React", "TypeScript", "Teamwork"],
    },
    "Backend Developer": {
      amount: 2,
      description:
        "We are looking for new backend developers to join our team.",
      requirements: ["Node.js", "SQL", "Teamwork"],
    },
    Designer: {
      amount: 1,
      description: "We are looking for a new designer to join our team.",
      requirements: ["Figma", "UX/UI Design", "Teamwork"],
    },
  },
}
