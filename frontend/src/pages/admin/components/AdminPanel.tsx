import { useRouter } from "@tanstack/react-router"
import { useAuth } from "../../../hooks/use-auth"
import { Box, Button, Text } from "@chakra-ui/react"

export const AdminPanel = () => {
  const router = useRouter()
  const { signOut } = useAuth()

  const dashboardSections = [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Students", path: "/admin/students" },
    { label: "Admin", path: "/admin/admin" },
    { label: "Projects", path: "/admin/projects" },
    { label: "Events & SoMe", path: "/admin/eventsNsome" },
    { label: "Admin Settings", path: "/admin/settings" },
    { label: "Resources", path: "/admin/resources" },
    { label: "Working Hours", path: "/admin/workinghours" },
    { label: "Assesments", path: "/admin/assignments" },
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

      {dashboardSections.map((item, index) => (
        <Button
          key={item.label}
          position="fixed"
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
          onClick={() => {
            if (item.path) {
              router.navigate({ to: item.path })
            }
          }}
        >
          {item.label}
        </Button>
      ))}

      <Button
        position="fixed"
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
