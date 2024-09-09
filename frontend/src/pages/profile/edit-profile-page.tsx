import { ChevronRightIcon } from "@chakra-ui/icons"
import {
  Button,
  Flex,
  Heading,
  Image,
  Switch,
  Text,
  useToast,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import defaultProfileBg from "../../assets/default-profile-bg.png"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/profile.$profileId/edit"
import {
  fetchCompetenceTracks,
  fetchStudyTracks,
} from "../../services/api-services"
import { editProfile } from "../../services/api-services-post"
import { CompetenceTrack, StudyTrack } from "../../types/profile"
import { Information } from "./components/information"

export const EditProfile = () => {
  const profile = Route.useLoaderData()
  const name = `${profile.firstName} ${profile.lastName}`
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
      }, 1000)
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
    profileData.email = (
      document.getElementById("Email") as HTMLInputElement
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
      email: profileData.email,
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

      <Flex
        w={{ sm: "100%", md: "80%" }}
        border={"1px solid #E9ECEF"}
        minH={"80vh"}
        direction={"column"}
        alignItems={"center"}
        mt={"20px"}
        position="relative"
      >
        <Flex minH={"20vh"} maxH={"21vh"} position={"relative"}>
          <Image src={defaultProfileBg} alt={name} />

          {/* Change profile background - for later versions */}
          {/* <IconButton
            aria-label="Change profile background"
            icon={<EditIcon />}
            position={"absolute"}
            right={"10px"}
            bottom={"5px"}
            mt={"100px"}
            variant={"white"}
          /> */}
        </Flex>

        {/* Profile img, name, and other info */}
        <Flex
          w={{ sm: "90%", md: "85%" }}
          h={{ base: "70px", sm: "80px", md: "120px", lg: "140px" }}
          top={{ base: "-40px", sm: "-50px", md: "-75px", lg: "-80px" }}
          position={"relative"}
          align={"center"}
        >
          <Flex flexShrink={0} position={"relative"}>
            <Image
              src={profile.profileImage}
              bg={"white"}
              borderRadius={"full"}
              border={"4px solid"}
              borderColor={"firma.whiteBg"}
              alt={name + " profile picture"}
              h={{ base: "70px", sm: "80px", md: "120px", lg: "140px" }}
            />

            {/* Change profile picture - for later versions */}
            {/* <IconButton
              aria-label="Change profile picture"
              icon={<EditIcon />}
              position={"absolute"}
              right={0}
              bottom={0}
              mt={"100px"}
              variant={"white"}
            /> */}
          </Flex>

          <Flex direction={"column"} ml={"20px"} h={"80%"} w={"full"}>
            {/* Make sure the white text is visible */}
            <Flex justifyContent={"left"} alignItems={"end"} h={"50%"}>
              <Heading
                color={"white"}
                bg={"rgb(0,0,0,0.5)"}
                boxShadow={"0px 0px 4px 4px rgba(0,0,0,0.5)"}
                size={{ base: "md", md: "lg" }}
              >
                {name}
              </Heading>
            </Flex>
            <Flex
              w={"100%"}
              justifyContent="left"
              alignItems={"top"}
              pt={"2%"}
              h={"50%"}
              gap={2}
            >
              <Text>Available for a new project:</Text>

              <Switch
                size="md"
                value={profile.isAvailable.toString()}
                id="Available"
                defaultChecked={profile.isAvailable}
              />
            </Flex>
          </Flex>
        </Flex>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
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
