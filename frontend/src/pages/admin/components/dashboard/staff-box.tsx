import { userAPI } from "@/services/API/user"
import { applicationAPI } from "@/services/API/application"
import { projectAPI } from "@/services/API/project"
import { StudentType } from "@/types/user/enums"
import { Box, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const StaffStats = () => {
  const [internCount, setInternCount] = useState(0)
  const [openApplicationsCount, setOpenApplicationsCount] = useState(0)
  const [openPositionsCount, setOpenPositionsCount] = useState(0)

  useEffect(() => {
    const fetchInternCount = async () => {
      const interns = await userAPI.countAvailableForProject(StudentType.INTERN)
      setInternCount(interns)
    }

    const fetchOpenApplicationsCount = async () => {
      const openApplications = await applicationAPI.getCountOfOpenApplications()
      setOpenApplicationsCount(openApplications)
    }

    const fetchOpenPositionsCount = async () => {
      const openPositions = await projectAPI.getOpenPositionsCount()
      setOpenPositionsCount(openPositions)
    }

    fetchInternCount()
    fetchOpenApplicationsCount()
    fetchOpenPositionsCount()
  }, [])

  const statBoxes = [
    {
      label: "Total Interns",
      color: "#CCEDFF",
      colorTwo: "#34789E",
      value: internCount || 0,
    },
    {
      label: "Open Applications",
      color: "#CCFFD4",
      colorTwo: "#2F953F",
      value: openApplicationsCount || 0,
      width: "170px",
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
      w="675px"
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
      <Box
        display="grid"
        gridTemplateColumns="147px 190px 147px 147px"
        gap="4px"
      >
        {statBoxes.map((box, index) => (
          <Box
            key={index}
            w="100%"
            h="93px"
            bg={box.color}
            display="flex"
            justifyContent="center"
            position="relative"
            alignItems="flex-end"
            padding="10px"
            borderRadius="8px"
            border={`1px solid ${box.colorTwo}`}
          >
            <Text
              top="15px"
              left="20px"
              fontSize="24px"
              fontWeight="500"
              color={box.colorTwo}
              fontStyle="Poppins"
              position="absolute"
            >
              {box.value}
            </Text>
            <Text
              fontSize="16px"
              color={box.colorTwo}
              fontWeight="500"
              fontStyle="Poppins"
            >
              {box.label}
            </Text>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
