import { Breadcrumbs } from "@/components/breadcrumbs"
import { toastBaseConfig } from "@/config/toast"
import { roleAPI } from "@/services/API/role"
import { skillAPI } from "@/services/API/skill"
import { studentProfileAPI } from "@/services/API/student-profile"
import { userAPI } from "@/services/API/user"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Button,
  Flex,
  Heading,
  Image,
  Text,
  Textarea,
  useToast,
} from "@chakra-ui/react"
import { Link, useRouter } from "@tanstack/react-router"
import { useState } from "react"
import { BsPerson } from "react-icons/bs"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/profile.$profileId/edit"
import { InputElement } from "./components/input-element"
import { ProfileBackground } from "./components/profile-background"
import { SelectRoles, SelectSkills } from "./components/roles-skills-section"
import { StudentProfileSection } from "./components/student-profile-section"

export const EditProfile = () => {
  const {
    profile,
    skillResponse,
    roleResponse,
    studyTracks,
    competenceTracks,
  } = Route.useLoaderData()
  const roles = roleResponse.data
  const skills = skillResponse.data
  const [profileData, setProfileData] = useState(profile)
  const toast = useToast()
  const router = useRouter()

  const removeRoles = async () => {
    const roleRemovals = {
      data: profile!.roles
        .filter((role) => !profileData!.roles.some(({ id }) => id === role.id))
        .map((role) => ({ userId: profile.id, roleId: role.id })),
    }

    await roleAPI.removeManyFromUser(roleRemovals)
  }

  const removeSkills = async () => {
    const skillRemovals = {
      data: profile!.skills
        .filter(
          (skill) => !profileData!.skills.some(({ id }) => id === skill.id)
        )
        .map((skill) => ({ userId: profile.id, skillId: skill.id })),
    }

    await skillAPI.removeManyFromUser(skillRemovals)
  }

  const addRoles = async () => {
    if (profileData) {
      const rolesUpdate = {
        roles: profileData.roles.map(({ id, isInterested }) => ({
          role: id,
          isInterested: isInterested,
        })),
      }

      await roleAPI.addManyToUser(profile!.id, rolesUpdate)
    }
  }

  const addSkills = async () => {
    if (profileData) {
      const skillsUpdate = {
        skills: profileData.skills.map(({ id, wantToLearn }) => ({
          skillId: id,
          wantToLearn: wantToLearn,
        })),
      }

      await skillAPI.addManyToUser(profile!.id, skillsUpdate)
    }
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

    try {
      if (!profile) return

      await userAPI.updateProfile(profile.id, basic)
      await studentProfileAPI.update(profile.id, studentProfile)

      await removeRoles()
      await removeSkills()
      await addRoles()
      await addSkills()

      toast({
        ...toastBaseConfig.success,
        title: "Profile saved",
        description: "Changes saved successfully",
      })

      await router.navigate({
        to: "/profile/$profileId",
        params: {
          profileId: profile.id,
        },
      })
    } catch (error) {
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description: "Failed to update, please refresh the page to try again",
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
                      disabled={true}
                      text={"First Name"}
                      value={profile.firstName ?? ""}
                      icon={<BsPerson />}
                      setter={setProfileData}
                    />
                    <InputElement
                      disabled={true}
                      text={"Last Name"}
                      value={profile.lastName ?? ""}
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
                  maxLength={2500}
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
