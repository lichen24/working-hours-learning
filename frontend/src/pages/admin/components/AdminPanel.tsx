import { useRouter } from "@tanstack/react-router"
import { useAuth } from "../../../hooks/use-auth"
import { Box, Button, Text } from "@chakra-ui/react"

export const AdminPanel = () => {
  const router = useRouter()
  const { signOut } = useAuth()
  const dashboardSections = [
    "Dashboard", // Link to /admin/dashboard
    "Students", // Link to /admin/students
    "Admin", // Link to /admin/adminpage
    "Projects", // Link to /admin/projects
    "Events & SoMe", // Link to /admin/events
    "Admin Settings", // Link to /admin/settings
    "Resources", // link to admin/resources
    "Working Hours", // Link to /admin/workinghours
  ]

  return (
    <Box w="340px" h="100vh" bg="white" border="1px solid #E9ECEF">
      <Text
        color="#6473FF"
        fontStyle="Poppins"
        fontSize="33px"
        fontWeight={800}
        mt="27px"
        ml="65px"
      >
        Project Gate
      </Text>

      <Button
        position="absolute"
        top="121px"
        left="20px"
        w="300px"
        h="50px"
        bg="#5C59E8"
        color="#FFFFFF"
        borderRadius="8px"
        fontStyle="Poppins"
        fontSize="25px"
      >
        Dashboard
      </Button>

      {dashboardSections.map((item, index) => (
        <Button
          key={item}
          position="absolute"
          top={`${121 + index * 57}px`}
          left="20px"
          w="300px"
          h="50px"
          bg="#DEDEFA"
          color="#5C59E8"
          borderRadius="8px"
          fontStyle="Poppins"
          fontSize="25px"
          _hover={{ bg: "#5C59E8", color: "#FFFFFF" }}
        >
          {item}
        </Button>
      ))}

      <Button
        position="absolute"
        bottom="65px"
        left="20px"
        w="300px"
        h="50px"
        bg="#5C59E8"
        color="#FFFFFF"
        borderRadius="8px"
        fontStyle="Poppins"
        fontSize="25px"
        onClick={async () => {
          await signOut()
          router.invalidate()
        }}
      >
        Logout
      </Button>
    </Box>
  )
}
