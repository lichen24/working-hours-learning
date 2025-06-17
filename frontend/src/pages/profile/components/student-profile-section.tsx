import { CompetenceTrack } from "@/types/competence-track/response"
import { StudyTrack } from "@/types/study-track/response"
import { User } from "@/types/user/response"
import { Flex } from "@chakra-ui/react"
import { Dispatch, SetStateAction } from "react"
import { BsBackpack, BsBook, BsCalendar } from "react-icons/bs"
import { MenuWithIcon } from "./drop-down-menu-element"

interface Props {
  profile: User
  setProfile: Dispatch<SetStateAction<User>>
  studyTracks: StudyTrack[]
  competenceTracks: CompetenceTrack[]
}

export const StudentProfileSection = ({
  profile,
  setProfile,
  studyTracks,
  competenceTracks,
}: Props) => {
  const years: string[] = Array.from(
    { length: 6 },
    (_, i) => (new Date().getFullYear() - i) as unknown as string
  )

  return (
    <Flex wrap={"wrap"}>
      <MenuWithIcon
        icon={<BsBook />}
        title={"Class Code"}
        defaultValue={profile.studentProfile?.studyTrack}
        menuOptions={studyTracks}
        setter={setProfile}
        type="StudyTrack"
      />
      <MenuWithIcon
        icon={<BsCalendar />}
        title={"Year of Starting Studies"}
        defaultValue={profile.studentProfile?.enrollmentYear}
        menuOptions={years}
        setter={setProfile}
        type="EnrollmentYear"
      />
      <MenuWithIcon
        icon={<BsBackpack />}
        title={"Competence Track"}
        defaultValue={profile.studentProfile?.competenceTrack}
        menuOptions={competenceTracks}
        setter={setProfile}
        type="CompetenceTrack"
      />
    </Flex>
  )
}
