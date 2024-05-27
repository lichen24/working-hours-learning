import React from "react"
import {
  Flex,
  Box,
  Text,
  Icon,
  Center,
  Menu,
  MenuButton,
  MenuList,
  MenuOptionGroup,
  MenuItemOption,
  Button,
} from "@chakra-ui/react"
import { QuestionOutlineIcon } from "@chakra-ui/icons"

interface StatusFilterProps {
  setStatus: (status: string) => void
}

const StatusFilter: React.FC<StatusFilterProps> = ({ setStatus }) => {
  return (
    <Flex alignItems="center">
      <Center
        w="48px"
        h="48px"
        borderRadius="50%"
        bg="gray.100"
        border="1px solid"
        borderColor="gray.200"
        mr={[2, 4]}
        mb={[2, 0]}
      >
        <Icon as={QuestionOutlineIcon} boxSize={4} />
      </Center>
      <Box>
        <Text fontSize="md" textAlign={"center"} color="gray.500" mb={1}>
          Status Type
        </Text>
        <Menu>
          <MenuButton as={Button} size="lg" w="150px">
            Select...
          </MenuButton>
          <MenuList>
            <MenuOptionGroup
              defaultValue=""
              title="Status"
              type="radio"
              onChange={(value) => setStatus(value as string)}
            >
              <MenuItemOption value="student">Student</MenuItemOption>
              <MenuItemOption value="intern">Intern</MenuItemOption>
            </MenuOptionGroup>
          </MenuList>
        </Menu>
      </Box>
    </Flex>
  )
}

export default StatusFilter
