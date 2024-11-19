import { roleServices } from "@/services/API/roles"
import { skillServices } from "@/services/API/skills"
import { userServices } from "@/services/API/user"
import { ChevronRightIcon } from "@chakra-ui/icons"
import {
  Button,
  Flex,
  Heading,
  Text,
  Textarea,
  useToast,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { BsPerson } from "react-icons/bs"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/profile.$profileId/edit"
import { InputElement } from "./components/input-element"
import { ProfileBackground } from "./components/profile-background"
import { SelectRoles, SelectSkills } from "./components/roles-skills-section"
import { StudentProfileSection } from "./components/student-profile-section"
import { Breadcrumbs } from "@/components/breadcrumbs"

export const EditProfile = () => {
  const { profile, skills, roles, studyTracks, competenceTracks } =
    Route.useLoaderData()
  const [profileData, setProfileData] = useState(profile)
  const toast = useToast()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const updateSkillsAndRoles = async () => {
    await removeSkillsAndRoles()
    await addSkillsAndRoles()
  }

  const removeSkillsAndRoles = async () => {
    profile.roles.forEach(async (role) => {
      await roleServices.removeRoleFromUser(profile.id, { role: role.id })
    })

    profile.skills.forEach(async (skill) => {
      await skillServices.removeSkillFromUser(profile.id, { skill: skill.id })
    })
  }

  const addSkillsAndRoles = async () => {
    profileData.roles.forEach(async (role) => {
      const roleData = { role: role.id, isInterested: role.isInterested }
      await roleServices.addRoleForUser(profile.id, roleData)
    })

    profileData.skills.forEach(async (skill) => {
      const skillData = { skill: skill.id, wantToLearn: skill.wantToLearn }
      await skillServices.addSkillForUser(profile.id, skillData)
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

    const basicProfile = await userServices.editProfile(basic)
    const studentProfileResult = await userServices.editStudentProfile(
      profile.id,
      studentProfile
    )

    /* profile.roles.forEach(async (role) => {
      await roleServices.removeRoleFromUser(profile.id, { role: role.id })
    })

    profile.skills.forEach(async (skill) => {
      await skillServices.removeSkillFromUser(profile.id, { skill: skill.id })
    })

    profileData.roles.forEach(async (role) => {
      const roleData = { role: role.id, isInterested: role.isInterested }
      await roleServices.addRoleForUser(profile.id, roleData)
    })

    profileData.skills.forEach(async (skill) => {
      const skillData = { skill: skill.id, wantToLearn: skill.wantToLearn }
      await skillServices.addSkillForUser(profile.id, skillData)
    }) */

    updateSkillsAndRoles()

    if (basicProfile === 200 /*&& studentProfileResult === 200*/) {
      toast({
        title: "Profile Saved",
        description: "Successfully saved your changes",
        status: "success",
        duration: 2500,
        isClosable: true,
      })
      setTimeout(() => {
        window.location.href = `/profile/${profile.id}`
      }, 2500)
    } else {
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
          <Flex
            direction={"column"}
            position={"relative"}
            top={"-30px"}
            gap={"20px"}
            px={"30px"}
          >
            <Heading size={"md"}>Information</Heading>

            {/* Text Inputs */}
            <Flex direction={"column"}>
              <Flex wrap={"wrap"}>
                <InputElement
                  text={"First Name"}
                  value={profile.firstName}
                  icon={<BsPerson />}
                  setter={setProfileData}
                />
                <InputElement
                  text={"Last Name"}
                  value={profile.lastName}
                  icon={<BsPerson />}
                  setter={setProfileData}
                />
              </Flex>
            </Flex>

            <StudentProfileSection
              profile={profileData}
              setProfile={setProfileData}
              studyTracks={studyTracks}
              competenceTracks={competenceTracks}
            />

            <Heading size={"md"} mt={"20px"}>
              Biography
            </Heading>

            {/* Bio */}
            <Flex wrap={"wrap"}>
              <Flex direction={"column"} w={"full"}>
                <Text>About Me</Text>

                <Textarea
                  id={"About Me"}
                  placeholder={"Tell Us About Yourself"}
                  bg={"#F8F9FA"}
                  border={"1px solid #E9ECEF"}
                  borderRadius={"20px"}
                  defaultValue={profile.bio ?? ""}
                  maxH={"200px"}
                  minLength={50}
                  maxLength={500}
                  onChange={(event) =>
                    setProfileData((prev) => ({
                      ...prev,
                      bio: event.target.value,
                    }))
                  }
                  required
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
