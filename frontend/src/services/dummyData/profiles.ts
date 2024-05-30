export const profileData = [
  {
    // TODO id to string
    id: 1,
    name: "Tauno Ykkönen",
    // TODO boolean active or not
    status: "Active",
    email: "tauno.ykkonen@edu.turkuamk.fi",
    // TODO optional to add discord
    discord: "",
    // TODO change better name than class
    class: "PTIVIS21O",
    graduated: false,
    available: true,
    visiableInStaffPage: true,
    aboutMe:
      "I am a student at Turku University of Applied Sciences. I am studying Information Technology. I am interested in web development and I am looking for a job as a frontend developer.",
    interestedRoles: ["Frontend Developer"],
    notInterestedRoles: ["Backend Developer", "UX Designer", "Project Manager"],
    skills: ["HTML", "CSS", "JavaScript", "React"],
    skillsToLearn: ["TypeScript", "Vue", "Angular"],
    openApplications: [
      {
        // TODO name to id
        projectId: "2",
        projectName: "Project Gate 3.0",
        role: "Frontend Developer",
        // TODO date to iso string
        appliedDate: "2021-01-01",
        // modificate application, or delete it
        applicationId: "no id",
      },
    ],
    currentProjects: [
      {
        projectId: "1",
        projectName: "Project Gate 2.0",
        role: "Developer",
        startDate: "2021-01-01",
      },
      {
        projectId: "2",
        projectName: "Project 3.0",
        role: "Project Manager",
        startDate: "2021-01-01",
      },
    ],
    projectHistory: [
      {
        projectName: "Project Gate 1.0",
        projectId: "3",
        role: "Developer",
        startDate: "2021-01-01",
        endDate: "2021-06-01",
      },
      {
        projectName: "Project Gate 2.0",
        projectId: "1",
        role: "Project Manager",
        startDate: "2021-01-01",
        endDate: "2021-06-01",
      },
    ],
  },

  // ---------------------------- OTHER PROFILES ----------------------------

  {
    id: 2,
    name: "Liisa Kakkonen",
    role: "Frontend Developer",
    status: "Active",
    assesed: "linkToAssesment2",
  },
  {
    id: 3,
    name: "Liisa Kolmonen",
    role: "Backend Developer",
    status: "Active",
    assesed: "yes",
  },
  {
    id: 4,
    name: "Maija Nelonen",
    role: "UX Designer",
    status: "Former",
    assesed: "yes",
  },
  {
    id: 5,
    name: "Jouni Kelonen",
    role: "Project Manager",
    status: "Former",
    assesed: "yes",
  },
  {
    id: 6,
    name: "Tauno Ilmonen",
    role: "Frontend Developer",
    status: "Former",
    assesed: "yes",
  },
  {
    id: 7,
    name: "Taina-Kaisa Kukkonen",
    role: "Backend Developer",
    status: "Former",
    assesed: "yes",
  },
  {
    id: 8,
    name: "Maija-Liisa Lohkonen",
    role: "UX Designer",
    status: "Former",
    assesed: "yes",
  },
]
