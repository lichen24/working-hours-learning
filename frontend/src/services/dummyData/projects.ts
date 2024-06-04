export const projectsData = [
  {
    id: "1",
    projectName: "Project Gate 2.0",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    projectStatus: "Ongoing",
    positions: "Open positions",
    projectType: "Internal",
    languages: ["English"],
    isUnderNDA: false,
    productOwner: { id: "1", firstName: "Matti", lastName: "Meikäläinen" },
    projectMembers: [
      {
        id: "1",
        firstName: "Tauno",
        lastName: "Ykkönen",
        role: "Project Manager",
        status: "Active",
        assesed: false,
      },
      {
        id: "2",
        firstName: "Liisa",
        lastName: "Kakkonen",
        role: "Frontend Developer",
        status: "Active",
        assesed: false,
      },
      {
        id: "3",
        firstName: "Liisa",
        lastName: "Kolmonen",
        role: "Backend Developer",
        status: "Active",
        assesed: true,
      },
      {
        id: "4",
        firstName: "Maija",
        lastName: "Nelonen",
        role: "UX Designer",
        status: "Former",
        assesed: true,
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
    startDate: "2021-01-01",
    endDate: "2021-12-31",
    deadline: "2021-12-31",
    projectPhase: 2,
    openPositions: [
      {
        position: "Frontend Developer",
        amount: 3,
        skills: ["React", "TypeScript", "Teamwork"],
      },
      {
        position: "Backend Developer",
        amount: 2,
        skills: ["Node.js", "SQL", "Teamwork"],
      },
      {
        position: "Designer",
        amount: 1,
        skills: ["Figma", "UX/UI Design", "Teamwork"],
      },
    ],
  },
  {
    id: "2",
    projectName: "Project Gate 3.0",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bookLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bookLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    projectStatus: "Upcoming",
    positions: "Open positions",
    projectType: "External",
    languages: [],
    // New field
    productOwner: "Matti Meikäläinen",
    participants: [],
    technologies: [],
    // New field
    dates: {
      startDate: "2021-01-01",
      endDate: "",
      deadline: "",
    },
    // New field
    openPositions: [
      {
        position: "Frontend Developer",
        amount: 3,
        skills: ["React", "TypeScript", "Teamwork"],
      },
      {
        position: "Backend Developer",
        amount: 2,
        skills: ["Node.js", "SQL", "Teamwork"],
      },
      {
        position: "Designer",
        amount: 1,
        skills: ["Figma", "UX/UI Design", "Teamwork"],
      },
    ],
  },
  {
    id: "3",
    projectName: "Project Gate 1.0",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    projectStatus: "Finished",
    positions: "No open positions",
    projectType: "Internal",
    languages: ["English", "Finnish"],
    // New field
    productOwner: "Matti Meikäläinen",
    participants: [
      {
        id: "5",
        name: "Jouni Kelonen",
        role: "Project Manager",
        status: "Former",
        assesed: "yes",
      },
      {
        id: "6",
        name: "Tauno Ilmonen",
        role: "Frontend Developer",
        status: "Former",
        assesed: "yes",
      },
      {
        id: "7",
        name: "Taina-Kaisa Kukkonen",
        role: "Backend Developer",
        status: "Former",
        // Link to view the assesment ???
        assesed: "yes",
      },
      {
        id: "8",
        name: "Maija-Liisa Lohkonen",
        role: "UX Designer",
        status: "Former",
        assesed: "yes",
      },
    ],
    technologies: ["Python"],
    // New field
    dates: {
      startDate: "2021-01-01",
      endDate: "2021-12-31",
      deadline: "2021-12-31",
    },
    // New field
    openPositions: [],
  },
]
