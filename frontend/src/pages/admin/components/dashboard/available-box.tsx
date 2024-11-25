import { Box, Grid, Text, SimpleGrid } from "@chakra-ui/react"
import { useState, useEffect } from "react"
import { userServices } from "@/services/API/user"
// WORKING
export const StudentAvailability = () => {
  const [availableCount, setAvailableCount] = useState(0)
  const [unavailableCount, setUnavailableCount] = useState(0)

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const { isAvailable, isUnavailable } =
          await userServices.getCountOfAvailability()
        setAvailableCount(isAvailable)
        setUnavailableCount(isUnavailable)
        console.log("isAvailable", isAvailable)
        console.log("isUnavailable", isUnavailable)
      } catch (error) {
        console.log("Fetching failed:", error)
      }
    }
    fetchAvailability()
  }, [])

  const statusBox = [
    {
      value: availableCount || 0, // default value zero
      label: "Available",
      color: "#CCFFD4",
      colorTwo: "#2F953F",
    },
    {
      value: unavailableCount || 0,
      label: "Unavailable",
      color: "#F8C7DE",
      colorTwo: "#A46281",
    },
  ]
  return (
    <Grid templateColumns="repeat(2, auto)">
      <Box
        w="339px"
        h="172px"
        bg="#F8F9FA"
        border="1px solid #EBEDF0"
        top="193px"
        left="1061px"
        borderRadius="8px"
        p="15px"
        ml="5px"
      >
        <Text
          fontStyle="Poppins"
          fontSize="24px"
          color="#8385A4"
          fontWeight="500"
          mb="10px"
          ml="15px"
          lineHeight="36px"
        >
          Available for Projects
        </Text>

        <SimpleGrid columns={2} spacing={1}>
          {statusBox.map((box, index) => (
            <Box
              key={index}
              w="147px"
              h="93px"
              bg={box.color}
              display={"flex"}
              position="relative"
              alignItems="flex-end"
              color={box.colorTwo}
              border="1px solid"
              borderColor={box.colorTwo}
              borderRadius="8px"
              p="10px"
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
                left="20px"
                position="absolute"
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
    </Grid>
  )
}
