import { ChevronRightIcon } from "@chakra-ui/icons"
import { Button, Flex, Text, useToast } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/profile.$profileId/edit"
import {
  fetchCompetenceTracks,
  fetchStudyTracks,
} from "../../services/api-services"
import { editProfile } from "../../services/api-services-post"
import { CompetenceTrack, StudyTrack } from "../../types/profile"
import { Information } from "./components/information"
import { ProfileBackground } from "./components/profile-background"
import { Breadcrumbs } from "../../components/breadcrumbs"

export const EditProfile = () => {
  const profile = Route.useLoaderData()
  const [profileData, setProfileData] = useState(profile)
  const toast = useToast()
  const [competenceTracks, setCompetenceTracks] = useState<CompetenceTrack[]>(
    []
  )
  const [studyTracks, setStudyTracks] = useState<StudyTrack[]>([])

  useEffect(() => {
    window.scrollTo(0, 0)

    try {
      const fetchCompetenceTracksData = async () => {
        const data = await fetchCompetenceTracks()
        setCompetenceTracks(data)
      }

      const fetchStudyTracksData = async () => {
        const data = await fetchStudyTracks()
        setStudyTracks(data)
      }

      fetchCompetenceTracksData()
      fetchStudyTracksData()
    } catch (error) {
      console.log(error)
    }
  }, [])

  // TODO: Save studenprofile and skill and role lists
  const updateProfile = async (data: Object) => {
    const basicProfile: boolean = await editProfile(data)
    /* const studentProfile: boolean = await editStudentProfile(
      profileData.id,
      studentProfileData
    ) */

    if (basicProfile /* && studentProfile */) {
      toast({
        title: "Profile Saved",
        description: "Successfully saved your changes",
        status: "success",
        duration: 3000,
        isClosable: true,
      })
      setTimeout(() => {
        window.location.href = `/profile/${profile.id}`
      }, 1500)
    } else {
      toast({
        title: "Error",
        description: "There was an error saving profile",
        status: "error",
        duration: 3000,
        isClosable: true,
      })
    }
  }

  const handleSubmit = () => {
    // Handle form submission
    // Id name is the same as the text on the page
    profileData.firstName = (
      document.getElementById("First Name") as HTMLInputElement
    ).value

    profileData.lastName = (
      document.getElementById("Last Name") as HTMLInputElement
    ).value

    if (profileData.studentProfile) {
      profileData.studentProfile.competenceTrack = (
        document.getElementById("Competence Track") as HTMLElement
      ).textContent as string
      profileData.studentProfile.studyTrack = (
        document.getElementById("Study Track") as HTMLElement
      ).textContent as string
      profileData.studentProfile.enrollmentYear = (
        document.getElementById("Year of Starting Studies") as HTMLElement
      ).textContent as unknown as number
    }

    profileData.bio = (
      document.getElementById("About Me") as HTMLInputElement
    ).value

    setProfileData(profileData)
    const data: Object = {
      firstName: profileData.firstName,
      lastName: profileData.lastName,
      bio: profileData.bio,
    }
    // Save data of student profile, to be finished later
    const studyTrack = studyTracks.find(
      (track) => track.fullName === profileData.studentProfile?.studyTrack
    )
    const competenceTrack = competenceTracks.find(
      (track) => track.fullName === profileData.studentProfile?.competenceTrack
    )

    const studentProfileData: Object = {
      studyTrackId: studyTrack?.id,
      competenceTrackId: competenceTrack?.id,
      enrollmentYear: profileData.studentProfile?.enrollmentYear,
    }
    console.log(studentProfileData)

    updateProfile(data)
  }

  return (
    <PageContainer>
      <Flex align={"center"} w={"80%"} mt={"20px"}>
        <Link
          to={"/profile/$profileId"}
          params={{ profileId: profile.id }}
          style={{ paddingRight: "1em", color: "#8385A4" }}
        >
          Profile
        </Link>

        <ChevronRightIcon boxSize={4} />

        <Text pl={"10px"}>Edit Profile</Text>
      </Flex>
      <Flex align={"center"} w={"80%"} mt={"20px"}>
        <Breadcrumbs></Breadcrumbs>
      </Flex>
      <ProfileBackground profile={profile} />
      <Flex
        w={{ sm: "100%", md: "80%" }}
        border={"1px solid #E9ECEF"}
        minH={"80vh"}
        direction={"column"}
        mt={"150px"}
        position="relative"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
          style={{ maxWidth: "100%" }}
        >
          <Information
            profile={profileData}
            setProfile={setProfileData}
            studyTracks={studyTracks}
            competenceTracks={competenceTracks}
          />

          <Flex justifyContent={"center"} gap={"1em"} mb={"1em"}>
            <Link to={"/profile/$profileId"} params={{ profileId: profile.id }}>
              <Button type={"reset"} variant={"white"} w={"5em"}>
                Cancel
              </Button>
            </Link>

            <Button type={"submit"} w={"5em"}>
              Save
            </Button>
          </Flex>
        </form>
      </Flex>
    </PageContainer>
  )
}
