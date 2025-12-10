import { Box, Grid, Input, Text } from "@chakra-ui/react"
import { useAuth } from "../../../hooks/use-auth"

export const SelfAssessmentBoxes = () => {
  const { user } = useAuth()

  return (
    <Grid
      templateColumns={{ base: "1fr", md: "repeat(3, minmax(200px, 300px))" }}
      gap={12}
      maxW="1200px"
      mx="auto"
      justifyContent="center"
      width="100%"
    >
      <Box bg="#EEEFF0" border="1px solid #D3D4D5" borderRadius="12px" p={4}>
        <Text
          fontSize="16px"
          fontWeight="600"
          lineHeight="24px"
          color="#212529"
          mb={0.5}
        >
          Name:
        </Text>
        <Input
          fontSize="16px"
          fontWeight="600"
          lineHeight="24px"
          color="#8385A4"
          value={`${user?.firstName} ${user?.lastName}`}
          border="none"
          bg="transparent"
          p={0}
          readOnly
          _focus={{ boxShadow: "none" }}
          _placeholder={{ color: "#8385A4" }}
        />
      </Box>

      <Box bg="#EEEFF0" border="1px solid #D3D4D5" borderRadius="12px" p={4}>
        <Text
          fontSize="16px"
          fontWeight="600"
          lineHeight="24px"
          color="#212529"
          mb={0.5}
        >
          Your project's name:
        </Text>
        <Input
          fontSize="16px"
          fontWeight="600"
          lineHeight="24px"
          color="#8385A4"
          placeholder="Write here..."
          border="none"
          bg="transparent"
          p={0}
          _focus={{ boxShadow: "none" }}
          _placeholder={{ color: "#8385A4" }}
        />
      </Box>

      <Box bg="#EEEFF0" border="1px solid #D3D4D5" borderRadius="12px" p={4}>
        <Text
          fontSize="16px"
          fontWeight="600"
          lineHeight="24px"
          color="#212529"
          mb={0.5}
        >
          Project manager's name:
        </Text>
        <Input
          fontSize="16px"
          fontWeight="600"
          lineHeight="24px"
          color="#8385A4"
          placeholder="Write here..."
          border="none"
          bg="transparent"
          p={0}
          _focus={{ boxShadow: "none" }}
          _placeholder={{ color: "#8385A4" }}
        />
      </Box>
    </Grid>
  )
}
