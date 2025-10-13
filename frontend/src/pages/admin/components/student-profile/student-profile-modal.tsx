import EditIcon from "@/assets/admin-user-edit.png"
import { courseAPI } from "@/services/API/course.ts"
import { noteAPI } from "@/services/API/note.ts"
import { projectAPI } from "@/services/API/project.ts"
import { userAPI } from "@/services/API/user.ts"
import { UsersCourses } from "@/types/course/response.ts"
import { Note } from "@/types/note/response.ts"
import { StudentOnProject } from "@/types/project/response.ts"
import { StudentData } from "@/types/resource-page/response.ts"
import { FormatType } from "@/types/user/enums.ts"
import { Student, User } from "@/types/user/response.ts"
import { Box, Button, Flex, Heading } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { AdminModal } from "../admin-modal.tsx"
import { AddStudentToProjectModal } from "./add-student-to-project-modal.tsx"
import { EditStudentProfileModal } from "./edit-student-profile-modal.tsx"
import { ProfileRow, ProjectRow } from "./student-profile-modal-rows.tsx"

interface Props {
  closeModal: (value: boolean) => void
  studentData: Student | StudentData
}

export const StudentProfileModal = ({ closeModal, studentData }: Props) => {
  const [openAddToProjectModal, setOpenAddToProjectModal] = useState(false)
  const [openEditProfileModal, setOpenEditProfileModal] = useState(false)
  const [projectStatus, setProjectStatus] = useState<"current" | "former">(
    "current"
  )

  //student's uuid, not shown in modal
  const userId = studentData.id

  const { data: student } = useQuery<User>({
    queryKey: ["student"],
    queryFn: () => userAPI.getById(userId, FormatType.FULL),
    placeholderData: keepPreviousData,
  })

  const { data: n } = useQuery<Note[]>({
    queryKey: ["notes", userId],
    queryFn: () => noteAPI.getByUserId(userId),
  })
  const notes = n?.map((note) => note.note) ?? []

  const { data: current } = useQuery<StudentOnProject[]>({
    queryKey: ["currentProjects"],
    queryFn: () => projectAPI.getByUserId(userId, "current"),
  })
  const currentProjects = current ?? []

  const { data: former } = useQuery<StudentOnProject[]>({
    queryKey: ["formerProjects"],
    queryFn: () => projectAPI.getByUserId(userId, "history"),
  })
  const formerProjects = former ?? []

  const { data: c } = useQuery<UsersCourses[]>({
    queryKey: ["courses"],
    queryFn: () => courseAPI.getByUserId(userId),
  })
  const courses = c ?? []

  const projectRows = (projects: StudentOnProject[]) => {
    if (projects.length === 0) {
      return <ProjectRow title={`No ${projectStatus} projects`} value="-" />
    }

    return projects.map((project) => (
      <ProjectRow
        key={project.name}
        title={project.name}
        value={project.roleNames.join(", ")}
      />
    ))
  }

  // Render add to project and edit profile modals if they are set to true
  if (openAddToProjectModal && student) {
    return (
      <AddStudentToProjectModal
        closeModal={() => setOpenAddToProjectModal(false)}
        studentData={student}
      />
    )
  }

  if (openEditProfileModal && student) {
    return (
      <EditStudentProfileModal
        closeModal={() => setOpenEditProfileModal(false)}
        studentData={student}
      />
    )
  }

  return (
    <Box>
      <AdminModal
        heading={"Student Profile"}
        closeModal={closeModal}
        headingButton
        handleHeadingButton={() => setOpenEditProfileModal(true)}
        headingButtonIcon={EditIcon}
        headingButtonIconAlt="Edit profile"
        contentGap="0"
        px="1%"
        modalContent={
          <Box>
            {/* Student info */}
            <ProfileRow
              title="Name"
              value={student?.firstName + " " + student?.lastName}
              isFirstRow
            />
            <ProfileRow title="Email" value={student?.username} />
            <ProfileRow
              title="Project Availability"
              value={student?.isAvailable ? "Yes" : "No"}
            />
            <ProfileRow
              title="Studying"
              value={student?.studentProfile?.studyTrack}
            />

            <ProfileRow
              title="Student ID"
              value={student?.studentProfile?.studentId}
            />

            <ProfileRow
              title="Course"
              value={courses.map((course) => course.course.name).join(", ")}
            />
            <ProfileRow title="Notes" value={notes.join(", ")} />

            {/* Projects  */}
            <Flex gap="2%" alignItems="center" mt="5%" mb="2%">
              <Heading color="firma.shade" fontWeight="medium" fontSize="25px">
                PROJECTS
              </Heading>

              <Button
                ml="3%"
                maxW="120px"
                w="100%"
                variant={projectStatus === "current" ? "blue" : "white"}
                onClick={() => setProjectStatus("current")}
              >
                Current
              </Button>
              <Button
                maxW="120px"
                w="100%"
                variant={projectStatus === "former" ? "blue" : "white"}
                onClick={() => setProjectStatus("former")}
              >
                Former
              </Button>
            </Flex>

            {/* Current and former projects */}
            <ProjectRow title="Project Name" value="Role" isFirstRow />
            <Box>
              {projectStatus === "current"
                ? projectRows(currentProjects)
                : projectRows(formerProjects)}
            </Box>
          </Box>
        }
        mb="0%"
        bottomDivider={false}
        singleButton
        handleSingleButton={() => setOpenAddToProjectModal(true)}
      />
    </Box>
  )
}
