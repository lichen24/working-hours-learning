import { useAuth } from "@/hooks/use-auth"
import { userAPI } from "@/services/API/user"
import { StudentType } from "@/types/user/enums"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, Grid, SimpleGrid, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const StudentAvailability = () => {
  const { user } = useAuth()
  const [availableCount, setAvailableCount] = useState(0)
  const [unavailableCount, setUnavailableCount] = useState(0)

  useEffect(() => {
    const loadData = async () => {
      try {
        const { available, unavailable } =
          await userAPI.countAvailableForProject(StudentType.AVAILABLE)

        setAvailableCount(available)
        setUnavailableCount(unavailable)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load availability statistics, please refresh the page to try again",
        })
      }
    }

    if (user) loadData()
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
