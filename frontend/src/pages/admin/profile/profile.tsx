import { Button, Flex, Img } from "@chakra-ui/react"
import { useNavigate } from "@tanstack/react-router"
import EditIcon from "@/assets/admin-user-edit.png"
import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Route } from "@/routes/admin/profile.$profileId"
import { ProfileCard } from "./components/profile-card.tsx"

export const Profile = () => {
  const { user } = Route.useLoaderData()
  const navigate = useNavigate()
  const tableTitles = ["Name", "Email", "Discord", "LinkedIn"]
  const tableData = [
    `${user.firstName} ${user.lastName}`,
    user.username,
    user.discord ?? "-",
    user.linkedIn ?? "-",
  ]

  if (user.studentProfile) {
    tableTitles.push("Study Track", "Enrollment Year", "Competence Track")
    tableData.push(
      user.studentProfile.studyTrack,
      user.studentProfile.enrollmentYear.toString(),
      user.studentProfile.competenceTrack
    )
  }

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" mx="auto">
        <Flex direction="row" alignItems="center" gap="3px">
          <AdminHeader title="Profile" />
          <Img
            src={EditIcon}
            alt={"Edit Profile"}
            maxH="26px"
            maxW="26px"
            onClick={() =>
              navigate({
                to: "/admin/profile/$profileId/edit-profile",
                params: { profileId: user.id },
              })
            }
            cursor="pointer"
            mb="10px"
          />
        </Flex>
        <ProfileCard tableTitles={tableTitles} tableData={tableData} />
        <Button
          mt={10}
          w={{ sm: "150px", md: "200px" }}
          h="50px"
          onClick={() =>
            navigate({
              to: "/admin/profile/$profileId/change-password",
              params: { profileId: user.id },
            })
          }
        >
          Change Password
        </Button>
      </Flex>
    </AdminLayout>
  )
}
