import CourseIcon from "@/assets/course-icon.svg"
import LockIcon from "@/assets/lock.png"
import BookIcon from "@/assets/register-book.png"
import CalendarIcon from "@/assets/register-calendar.png"
import NameIcon from "@/assets/register-icon.png"
import UserTagIcon from "@/assets/register-user-tag.png"
import EmailIcon from "@/assets/sms.png"
import { IconInput } from "@/components/icon-input"
import { CompetenceTrack } from "@/types/competence-track/response"
import { Course } from "@/types/course/response"
import { StudyTrack } from "@/types/study-track/response"
import { Flex } from "@chakra-ui/react"
import { Dispatch, SetStateAction } from "react"
import { DropdownList } from "./drop-down-list"

interface Props {
  studentPage?: boolean
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  studentId: string
  studyTracks: StudyTrack[]
  competenceTracks: CompetenceTrack[]
  courses: Course[]
  enrollmentYear: number
  setFirstName: Dispatch<SetStateAction<string>>
  setLastName: Dispatch<SetStateAction<string>>
  setEmail: Dispatch<SetStateAction<string>>
  setPassword: Dispatch<SetStateAction<string>>
  setConfirmPassword: Dispatch<SetStateAction<string>>
  setStudentId: Dispatch<SetStateAction<string>>
  setStudyTrackId: Dispatch<SetStateAction<string>>
  setCompetenceTrackId: Dispatch<SetStateAction<string>>
  setEnrollmentYear: Dispatch<SetStateAction<number>>
  setCourseId: Dispatch<SetStateAction<string>>
}

export const FormContent = ({
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  studentId,
  studyTracks,
  courses,
  competenceTracks,
  setFirstName,
  setLastName,
  setEmail,
  setPassword,
  setStudentId,
  setConfirmPassword,
  setCompetenceTrackId,
  setStudyTrackId,
  setCourseId,
  setEnrollmentYear,
  studentPage,
}: Props) => {
  return (
    <Flex
      justifyContent="space-between"
      width="100%"
      gap={studentPage ? "3" : "5"}
      flexDir="column"
    >
      <Flex justifyContent="space-between" width="100%" gap="5">
        <IconInput
          label="First Name"
          placeholder="First Name"
          type="text"
          icon={NameIcon}
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          w={studentPage ? "1/2" : "100%"}
          isRequired
        />

        <IconInput
          label="Last Name"
          placeholder="Last Name"
          type="text"
          icon={NameIcon}
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          w={studentPage ? "1/2" : "100%"}
          isRequired
        />
      </Flex>
      <IconInput
        label="E-mail"
        placeholder={studentPage ? "Email" : "Enter your School e-mail"}
        type="email"
        icon={EmailIcon}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        isRequired
      />
      <IconInput
        label="Password"
        placeholder={studentPage ? "Password" : "Enter your password"}
        type="password"
        icon={LockIcon}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        isRequired
      />
      <IconInput
        label="Re-Password"
        placeholder={
          studentPage ? "Repeat password" : "Enter your password again"
        }
        type="password"
        icon={LockIcon}
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        isRequired
      />
      <IconInput
        label="Student ID number"
        placeholder={
          studentPage ? "Student ID number" : "Enter student ID number"
        }
        type="text"
        icon={UserTagIcon}
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        isRequired
      />

      <DropdownList
        icon={BookIcon}
        heading="Competence Track"
        dropDownOptions={competenceTracks}
        onChange={(e) => setCompetenceTrackId(e.toString())}
        width={studentPage ? "536px" : "256px"}
        isRequired
      />
      <DropdownList
        icon={UserTagIcon}
        heading="Class Code"
        dropDownOptions={studyTracks}
        onChange={(e) => setStudyTrackId(e.toString())}
        width={studentPage ? "536px" : "256px"}
        isRequired
      />
      <DropdownList
        icon={CalendarIcon}
        dropDownOptions={[]}
        heading="Year of Starting Studies"
        onChange={(e) => setEnrollmentYear(parseInt(e))}
        width={studentPage ? "536px" : "256px"}
        isRequired
      />
      <DropdownList
        icon={CourseIcon}
        dropDownOptions={courses}
        heading="Choose a course"
        onChange={(e) => setCourseId(e)}
        width={studentPage ? "536px" : "256px"}
        isRequired
      />
    </Flex>
  )
}
