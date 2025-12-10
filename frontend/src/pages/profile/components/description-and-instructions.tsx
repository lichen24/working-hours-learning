import { Box, Divider, Heading, Text, VStack } from "@chakra-ui/react"

interface Props {
  firstName?: string
  lastName?: string
}

export const DescriptionAndInstructions = ({ firstName, lastName }: Props) => {
  return (
    <Box
      width="1100px"
      maxWidth="100%"
      mx="auto"
      my={8}
      opacity={1}
      px={{ base: 4, md: 6 }}
    >
      <Divider mt={8} mb={8} borderColor="#babbbcff" />

      <VStack align="stretch" spacing="24px">
        <Box>
          <Heading
            as="h3"
            size="xs"
            color="gray.500"
            textTransform="uppercase"
            mb={2}
            fontWeight="normal"
          >
            DESCRIPTION
          </Heading>
          <Text color="gray.800">
            Hello, {firstName} {lastName}. When you submit this form, the owner
            will see your name and email address.
          </Text>
        </Box>

        <Box>
          <Heading
            as="h3"
            size="xs"
            color="gray.500"
            textTransform="uppercase"
            mb={2}
            fontWeight="normal"
          >
            INSTRUCTIONS
          </Heading>
          <Text color="gray.800">
            Answer all after reading through each sections of the assessment and
            click on submit.{" "}
            <Text as="span" color="red.500">
              *
            </Text>{" "}
            Required
          </Text>
        </Box>
      </VStack>

      <Divider mt={8} borderColor="#babbbcff" />
    </Box>
  )
}
