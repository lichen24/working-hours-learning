import { Flex } from "@chakra-ui/react"
import { Dispatch, SetStateAction } from "react"
import { BsBackpack, BsBook, BsCalendar } from "react-icons/bs"
import { CompetenceTrack, Profile, StudyTrack } from "../../../types/profile"
import { MenuWithIcon } from "./drop-down-menu-element"

interface Props {
  profile: Profile
  setProfile: Dispatch<SetStateAction<Profile>>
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
        icon={<BsBackpack />}
        title={"Competence Track"}
        defaultValue={profile.studentProfile?.competenceTrack}
        menuOptions={competenceTracks}
        setter={setProfile}
        type="CompetenceTrack"
      />
      <MenuWithIcon
        icon={<BsBook />}
        title={"Study Track"}
        defaultValue={profile.studentProfile?.studyTrack}
        menuOptions={studyTracks}
        setter={setProfile}
        type="StudyTrack"
      />
      <MenuWithIcon
        icon={<BsCalendar />}
        title={"Year of Starting Studies"}
        defaultValue={
          profile.studentProfile?.enrollmentYear as unknown as string
        }
        menuOptions={years}
        setter={setProfile}
        type="EnrollmentYear"
      />
    </Flex>
  )
}
