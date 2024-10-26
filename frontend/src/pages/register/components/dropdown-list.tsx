import {
  Box,
  Text,
  Flex,
  Button,
  Menu,
  Image,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"

interface Props {
  icon: any
  heading: string
}

// TODO: update selected item to form (now stuck on 'select...')

export const DropdownList = ({ icon, heading }: Props): JSX.Element => {
  return (
    <Flex mt="3">
      <Menu>
        <Flex alignItems="space-between">
          <Box
            mr="2"
            minHeight="62px"
            minWidth="62px"
            bg="#F8F9FA"
            border="1px solid #E9ECEF"
            borderRadius="full"
            display="flex"
          >
            <Image src={icon} height="24px" m="auto" />
          </Box>

          <MenuButton
            as={Button}
            variant="white"
            border="none"
            color="firma.text"
            h="56px"
            w="256px"
            textAlign="left"
            _hover={{ boxShadow: "none" }}
          >
            <Text color="firma.shade" mb="1">
              {heading}
            </Text>

            <Flex
              width="100%"
              alignItems="center"
              justifyContent="space-between"
            >
              <Text fontSize="20px">Select...</Text>
              <BsChevronDown />
            </Flex>
          </MenuButton>

          {/* TODO: bring items from database */}
          <MenuList>
            <MenuItem>Option 1</MenuItem>
            <MenuItem>Option 2</MenuItem>
          </MenuList>
        </Flex>
      </Menu>
    </Flex>
  )
}
