import { useState, useEffect } from "react"
import { Box, SimpleGrid, Text } from "@chakra-ui/react"
import { userServices } from "@/services/API/user"
/* Open applications is ON TODO */
/* Vacancies is ?!?!?!? */

export const StaffStats = () => {
  const [internCount, setInternCount] = useState(0)

  useEffect(() => {
    const fetchInternCount = async () => {
      try {
        const isIntern = await userServices.getInternCount()
        setInternCount(isIntern)
        console.log("isIntern", isIntern)
      } catch (error) {
        console.log("Fetching failed:", error)
      }
    }
    fetchInternCount()
  }, [])

  const statBoxes = [
    {
      label: "Total Interns",
      color: "#CCEDFF",
      colorTwo: "#34789E",
      value: internCount || 0,
    },
    {
      label: `Open Applications`,
      color: "#CCFFD4",
      colorTwo: "#2F953F",
    },
    {
      label: "Vacancies",
      color: "#FFEECC",
      colorTwo: "#DE9E21",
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

      <SimpleGrid columns={4} spacing={1}>
        {statBoxes.map((box, index) => (
          <Box
            key={index}
            w="147px"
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
      </SimpleGrid>
    </Box>
  )
}
