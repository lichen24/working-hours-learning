import { Breadcrumbs } from "@/components/breadcrumbs"
import { useAuth } from "@/hooks/use-auth"
import { roleAPI } from "@/services/API/role"
import { skillAPI } from "@/services/API/skill"
import { studentProfileAPI } from "@/services/API/student-profile"
import { userAPI } from "@/services/API/user"
import {
  Button,
  Flex,
  Heading,
  Image,
  Text,
  Textarea,
  useToast,
} from "@chakra-ui/react"
import { Link, Router, useRouter } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { BsPerson } from "react-icons/bs"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/profile.$profileId/edit"
import { InputElement } from "./components/input-element"
import { ProfileBackground } from "./components/profile-background"
import { SelectRoles, SelectSkills } from "./components/roles-skills-section"
import { StudentProfileSection } from "./components/student-profile-section"

export const EditProfile = () => {
  const { profile, skills, roles, studyTracks, competenceTracks } =
    Route.useLoaderData()
  const [profileData, setProfileData] = useState(profile)
  const toast = useToast()
  const router = useRouter()
  const { user, updateUser } = useAuth()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    setProfileData(profile);
  }, [profile]);

  const removeSkillsAndRoles = async () => {
    profile.roles.forEach(async (role) => {
      if (!profileData.roles.some((r) => r.id === role.id)) {
        await roleAPI.removeFromUser(profile.id, { role: role.id })
      }
    })

    profile.skills.forEach(async (skill) => {
      if (!profileData.skills.some((s) => s.id === skill.id)) {
        await skillAPI.removeFromUser(profile.id, { skillId: skill.id })
      }
    })
  }

  const addSkillsAndRoles = async () => {
    profileData.roles.forEach(async (role) => {
      const roleData = { role: role.id, isInterested: role.isInterested }
      await roleAPI.addToUser(profile.id, roleData)
    })

    profileData.skills.forEach(async (skill) => {
      const skillData = { skillId: skill.id, wantToLearn: skill.wantToLearn }
      await skillAPI.addToUser(profile.id, skillData)
    })
  }

  const handleSubmit = async () => {
    const studyTrackId = studyTracks.filter(
      (track) => track.fullName === profileData.studentProfile?.studyTrack
    )[0].id

    const competenceId = competenceTracks.filter(
      (track) => track.fullName === profileData.studentProfile?.competenceTrack
    )[0].id

    const basic = {
      firstName: profileData.firstName,
      lastName: profileData.lastName,
      bio: profileData.bio,
    }

    const studentProfile = {
      studyTrackId: studyTrackId,
      competenceTrackId: competenceId,
      enrollmentYear: profileData.studentProfile?.enrollmentYear,
    }

    // FIXME: Matteus - I will refactor this in @feat/graceful-errors
    try {
      if (!user?.id)
        throw new Error(
          "The user must be authenticated to update their profile."
        )

      await userAPI.updateProfile(user.id, basic)
      await studentProfileAPI.update(profile.id, studentProfile)

      updateUser({
        ...user,
        ...basic,
      })

      removeSkillsAndRoles()
      addSkillsAndRoles()

      toast({
        title: "Profile Saved",
        description: "Successfully saved your changes",
        status: "success",
        duration: 1500,
        isClosable: true,
      })

      router.navigate({
        to: "/profile/$profileId",
        params: {
          profileId: profile.id,
        },
      })
    } catch {
      toast({
        title: "Error",
        description: "There was an error saving profile",
        status: "error",
        duration: 2500,
        isClosable: true,
      })
    }
  }

  return (
    <PageContainer>
      <Flex align={"center"} w={"80%"} my={"20px"}>
        <Breadcrumbs
          previousSegment="Profile"
          currentSegment="Edit Profile"
        ></Breadcrumbs>
      </Flex>

      <Flex w={{ sm: "100%", md: "80%" }}>
        <ProfileBackground profile={profile} />
      </Flex>
      
      <Flex
        w={{ sm: "100%", md: "80%" }}
        border={"1px solid #E9ECEF"}
        minH={"80vh"}
        direction={"column"}
        position="relative"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
          style={{ maxWidth: "100%" }}
        >
          <Flex
            direction={"column"}
            left={"30px"}
            gap={"20px"}
            px={"30px"}
            mt={"60px"}
          >
            {/* Text Inputs and profile picture */}
            <Flex direction={"column"}>
              <Flex wrap={"wrap"}>
                <Flex flexShrink={0} mr={"60px"}>
                  <Image
                    src={profileData.profileImage}
                    bg={"white"}
                    borderRadius={"full"}
                    border={"4px solid"}
                    borderColor={"firma.whiteBg"}
                    alt={profileData.firstName + " profile picture"}
                    h={"150px"}
                  />
                </Flex>
                <Flex direction={"column"}>
                  <Heading fontWeight={500} fontSize={"24px"}>
                    Fill Details
                  </Heading>
                  <Flex direction={"row"} gap={"12px"}>
                    <InputElement
                      text={"First Name"}
                      value={profileData.firstName}
                      icon={<BsPerson />}
                      setter={setProfileData}
                    />
                    <InputElement
                      text={"Last Name"}
                      value={profileData.lastName}
                      icon={<BsPerson />}
                      setter={setProfileData}
                    />
                  </Flex>
                  <StudentProfileSection
                    profile={profileData}
                    setProfile={setProfileData}
                    studyTracks={studyTracks}
                    competenceTracks={competenceTracks}
                  />
                </Flex>
              </Flex>
            </Flex>

            <Flex w={"95%"} borderWidth={"1px"} borderColor={"#E9ECEF"} />

            <Heading fontSize={"24px"} fontWeight={500} mt={"20px"}>
              Biography
            </Heading>

            {/* Bio */}
            <Flex wrap={"wrap"}>
              <Flex direction={"column"} w={"full"}>
                <Text fontSize={"14px"}>About Me</Text>

                <Textarea
                  id={"About Me"}
                  placeholder={"Tell Us About Yourself"}
                  bg={"#F8F9FA"}
                  border={"1px solid #E9ECEF"}
                  borderRadius={"16px"}
                  value={profileData.bio ?? ""}
                  maxH={"200px"}
                  width={"95%"}
                  minLength={50}
                  maxLength={500}
                  onChange={(event) =>
                    setProfileData((prev) => ({
                      ...prev,
                      bio: event.target.value,
                    }))
                  }
                />
              </Flex>
            </Flex>

            <SelectRoles
              profile={profileData}
              setProfile={setProfileData}
              roles={roles}
            />

            <SelectSkills
              profile={profileData}
              setProfile={setProfileData}
              skills={skills}
            />
          </Flex>
          <Flex justifyContent={"center"} gap={"16px"} mb={"40px"}>
            <Button type={"submit"} w={"200px"}>
              Save
            </Button>
            <Link to={"/profile/$profileId"} params={{ profileId: profile.id }}>
              <Button type={"reset"} variant={"white"} w={"200px"}>
                Cancel
              </Button>
            </Link>
          </Flex>
        </form>
      </Flex>
    </PageContainer>
  )
}
