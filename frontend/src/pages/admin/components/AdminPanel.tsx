import { Privilege } from "@/types/user/enums"
import { Box, Button, Text } from "@chakra-ui/react"
import { Link, useLocation, useRouter } from "@tanstack/react-router"
import { useAuth } from "../../../hooks/use-auth"

export const AdminPanel = () => {
  const router = useRouter()
  const { signOut, user } = useAuth()
  const location = useLocation()

  const dashboardSections = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      privileges: [Privilege.ADMIN, Privilege.TEACHER],
    },
    {
      label: "Students",
      path: "/admin/students",
      privileges: [Privilege.ADMIN, Privilege.TEACHER],
    },
    {
      label: "Teachers",
      path: "/admin/teachers",
      privileges: [Privilege.SUPERADMIN],
    },
    {
      label: "Projects",
      path: "/admin/projects",
      privileges: [Privilege.ADMIN, Privilege.TEACHER],
    },
    {
      label: "Events & SoMe",
      path: "/admin/eventsNsome",
      privileges: [Privilege.ADMIN, Privilege.TEACHER, Privilege.SOME],
    },
    {
      label: "Admin Settings",
      path: "/admin/settings",
      privileges: [Privilege.ADMIN, Privilege.TEACHER],
    },
    {
      label: "Resources",
      path: "/admin/resources",
      privileges: [Privilege.ADMIN, Privilege.TEACHER],
    },
    {
      /** {
      label: "Working Hours",
      path: "/admin/workinghours",
      privileges: [Privilege.ADMIN, Privilege.TEACHER],
    },**/
    },
    {
      /**
      label: "Assessments",
      path: "/admin/assessments",
      privileges: [Privilege.TEACHER],
        **/
    },
    {
      label: "Courses",
      path: "/admin/courses",
      privileges: [Privilege.TEACHER],
    },
  ]

  return (
    <Box
      maxW={{
        lg: "260px",
        "2xl": "340px",
      }}
      w="100%"
      h="100vh"
      bg="white"
      border="1px solid #E9ECEF"
      display="flex"
      flexDirection="column"
    >
      <Link to="/admin/dashboard">
        <Text
          color="#6473FF"
          fontStyle="Poppins"
          fontSize="33px"
          fontWeight={800}
          mt={{ "2xl": "27px", lg: "20px" }}
          ml={{ "2xl": "65px", lg: "40px" }}
        >
          Project Gate
        </Text>
      </Link>
      <Box
        flex="1"
        display="flex"
        flexDirection="column"
        mt="50px"
        alignItems="center"
      >
        {dashboardSections.map((item) => {
          const isActive = location.pathname === item.path
          const privilege = user?.privilege
          if (privilege && item.privileges?.includes(privilege)) {
            return (
              <Button
                key={item.label}
                w="90%"
                maxW="300px"
                h="50px"
                bg={isActive ? "#5C59E8" : "#DEDEFA"}
                color={isActive ? "#FFFFFF" : "#5C59E8"}
                borderRadius="8px"
                fontStyle="Poppins"
                fontSize="25px"
                mb="8px"
                _hover={{ bg: "#5C59E8", color: "#FFFFFF" }}
                onClick={async () => {
                  if (item.path) {
                    await router.navigate({ to: item.path })
                  }
                }}
              >
                {item.label}
              </Button>
            )
          }
        })}
      </Box>
      <Box display="flex" justifyContent="center" mb="65px">
        <Button
          w="90%"
          maxW="300px"
          h="50px"
          bg="#5C59E8"
          color="#FFFFFF"
          borderRadius="8px"
          fontStyle="Poppins"
          fontSize="25px"
          onClick={async () => {
            await signOut()
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  )
}
