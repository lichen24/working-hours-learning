import { useState, useEffect } from "react"
import { useNavigate, useRouter } from "@tanstack/react-router"
import { Button, Flex, Image, useToast } from "@chakra-ui/react"
import { isAxiosError } from "axios"
import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { EditTextFields } from "@/pages/admin/profile/components/edit-text-fields.tsx"
import { Route } from "@/routes/admin/profile.$profileId/edit-profile.tsx"
import { displayErrorToast } from "@/utils/toast-manager.ts"
import { userAPI } from "@/services/API/user.ts"
import { useAuth } from "@/hooks/use-auth.ts"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal.tsx"
import { StudentProfileSection } from "@/pages/profile/components/student-profile-section.tsx"
import { StudentProfileOnUser } from "@/types/user/response.ts"
import { studentProfileAPI } from "@/services/API/student-profile.ts"
import { toastBaseConfig } from "@/config/toast.ts"

export interface ChangedData {
  firstName: string
  lastName: string
  email: string
  discord: string
  linkedIn: string
  studentProfile?: StudentProfileOnUser | null
}

export const EditProfile = () => {
  const { user, competenceTracks, studyTracks } = Route.useLoaderData()
  const { user: authUser, updateUser } = useAuth()
  const [data, setData] = useState<ChangedData>({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.username,
    discord: user?.discord ?? "",
    linkedIn: user?.linkedIn ?? "",
    studentProfile: user?.studentProfile,
  })
  const [openConfirmationModal, setOpenConfirmationModal] =
    useState<boolean>(false)
  const [studentProfile, setStudentProfile] = useState(user)

  const navigate = useNavigate()
  const router = useRouter()
  const toast = useToast()

  useEffect(() => {
    setData((prev) => ({
      ...prev,
      studentProfile: studentProfile.studentProfile,
    }))
  }, [studentProfile])

  const onSave = async () => {
    try {
      const studyTrackId = studyTracks.find(
        (track) => track.fullName === data.studentProfile?.studyTrack
      )?.id

      const competenceId = competenceTracks.find(
        (track) => track.fullName === data.studentProfile?.competenceTrack
      )?.id

      await userAPI.updateProfile(user.id, {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        discordUsername: data.discord === "" ? null : data.discord,
        linkedInLink: data.linkedIn === "" ? null : data.linkedIn,
      })
      if (data.studentProfile) {
        await studentProfileAPI.update(user.id, {
          studyTrackId: studyTrackId,
          competenceTrackId: competenceId,
          enrollmentYear: data.studentProfile.enrollmentYear,
        })
      }

      if (authUser) {
        updateUser({
          ...authUser,
          firstName: data.firstName,
          lastName: data.lastName,
        })
      }
      await router.invalidate()
      await navigate({
        to: "/admin/profile/$profileId",
        params: { profileId: user.id },
      })

      toast({
        ...toastBaseConfig.success,
        title: "Profile Changed",
        description: "Profile Data was updated successfully",
      })
    } catch (error) {
      let errorMessage = "An unexpected error occurred"
      if (data.firstName === "") {
        errorMessage = "First Name cannot be empty"
      } else if (data.lastName === "") {
        errorMessage = "Last Name cannot be empty"
      } else if (data.email === "") {
        errorMessage = "Email cannot be empty"
      } else if (isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message
      }
      displayErrorToast(error, null, {
        title: "Failed to update profile",
        description: errorMessage,
      })
      setOpenConfirmationModal(false)
    }
  }

  if (openConfirmationModal) {
    return (
      <ConfirmationModal
        closeModal={() => setOpenConfirmationModal(false)}
        title="Profile Changes"
        action="save profile changes"
        onSave={onSave}
      />
    )
  }

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" mx="auto">
        <AdminHeader title="Profile" />
        <Flex direction="row" gap={20}>
          <EditTextFields data={data} setData={setData} />
          <Image
            src={user.profileImage}
            bg={"white"}
            borderRadius={"full"}
            border={"4px solid"}
            borderColor={"firma.whiteBg"}
            alt={user.firstName + " profile picture"}
            h={{ sm: "100px", md: "160px" }}
            w={{ sm: "100px", md: "160px" }}
          />
        </Flex>
        {user.studentProfile && (
          <Flex mt="20px" direction="column">
            <AdminHeader title="Student Profile" />
            <StudentProfileSection
              profile={studentProfile}
              setProfile={setStudentProfile}
              studyTracks={studyTracks}
              competenceTracks={competenceTracks}
            />
          </Flex>
        )}
        <Flex
          direction="row"
          gap={10}
          justify="center"
          mt={user.studentProfile ? "50px" : "100px"}
        >
          <Button
            variant="blue"
            w={{ sm: "150px", md: "200px" }}
            h="50px"
            onClick={() => setOpenConfirmationModal(true)}
          >
            Save
          </Button>
          <Button
            variant="white"
            w={{ sm: "150px", md: "200px" }}
            h="50px"
            onClick={() =>
              navigate({
                to: "/admin/profile/$profileId",
                params: { profileId: user.id },
              })
            }
          >
            Cancel
          </Button>
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
