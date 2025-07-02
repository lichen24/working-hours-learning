import { useAuth } from "@/hooks/use-auth"
import { applicationAPI } from "@/services/API/application"
import { projectAPI } from "@/services/API/project"
import { userAPI } from "@/services/API/user"
import { StudentType } from "@/types/user/enums"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, Flex, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const StaffStats = () => {
  const { user } = useAuth()
  const [internCount, setInternCount] = useState(0)
  const [openApplicationsCount, setOpenApplicationsCount] = useState(0)
  const [openPositionsCount, setOpenPositionsCount] = useState(0)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [interns, openApplications, openPositions] = await Promise.all([
          userAPI.countAvailableForProject(StudentType.INTERN),
          applicationAPI.getCountOfOpenApplications(),
          projectAPI.getOpenPositionsCount(),
        ])

        setInternCount(interns)
        setOpenApplicationsCount(openApplications)
        setOpenPositionsCount(openPositions)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load staff statistics, please refresh the page to try again",
        })
      }
    }

    if (user) loadData()
  }, [])

  const statBoxes = [
    {
      label: "Total Interns",
      color: "#CCEDFF",
      colorTwo: "#34789E",
      value: internCount || 0,
      w: "130px",
    },
    {
      label: "Open Applications",
      color: "#CCFFD4",
      colorTwo: "#2F953F",
      value: openApplicationsCount || 0,
      w: "179px",
    },
    {
      label: "Vacancies",
      color: "#FFEECC",
      colorTwo: "#DE9E21",
      value: openPositionsCount || 0,
    },
    {
      label: "BLANK CARD",
      color: "#6473FF",
      colorTwo: "#FFFFFF",
      value: "00000",
    },
  ]

  return (
    <Box
      w="664px"
      h="172px"
      bg="#F8F9FA"
      border="1px solid #EBEDF0"
      borderRadius="8px"
      p="15px"
    >
      <Text
        fontStyle="Poppins"
        fontSize="24px"
        color="#8385A4"
        fontWeight="500"
        mb="10px"
        lineHeight="36px"
      >
        Current Staff
      </Text>

      <Flex gap="8px" flexWrap="wrap">
        {statBoxes.map(({ color, colorTwo, value, label, w }, index) => (
          <Box
            key={index}
            w={w || "147px"}
            h="93px"
            bg={color}
            display="flex"
            justifyContent="center"
            position="relative"
            alignItems="flex-end"
            padding="10px"
            borderRadius="8px"
            border={`1px solid ${colorTwo}`}
          >
            <Text
              top="15px"
              left="20px"
              fontSize="24px"
              fontWeight="500"
              color={colorTwo}
              fontStyle="Poppins"
              position="absolute"
            >
              {value}
            </Text>
            <Text
              fontSize="16px"
              color={colorTwo}
              fontWeight="500"
              fontStyle="Poppins"
            >
              {label}
            </Text>
          </Box>
        ))}
      </Flex>
    </Box>
  )
}
