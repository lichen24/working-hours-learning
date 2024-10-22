import { Box, Flex, Image, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { BsDiscord, BsLinkedin } from "react-icons/bs"
import { StaffProfile } from "../../../types/staff"

interface Props {
  profile: StaffProfile
}

export const StaffCard = ({ profile }: Props) => {
  return (
    <Box w="180px" h={"261px"} mx="30px" my={"15px"} textAlign="center">
      <Link to={"/profile/$profileId"} params={{ profileId: profile.id }}>
        <Image
          src={`http://localhost:3001/api/v1/user/image/${profile.id}`} // TODO - when backend is ready
          h="140px"
          w="140px"
          bg={"white"}
          borderRadius="full"
          border={"1px"}
          borderColor={"#CCCCCC"}
          mx={"auto"}
        />

        <Text marginTop="10px" fontWeight={600} textDecor={""}>
          {profile.lastName} {profile.firstName}
        </Text>
      </Link>

      <Flex align={"center"} gap={2} justify={"center"}>
        <Text
          as={"a"}
          href={`mailto:${profile.email}`}
          target="_blank"
          rel="noopener noreferrer"
          fontSize={"14px"}
          color={"firma.shade"}
          _hover={{ textDecoration: "underline", cursor: "pointer" }}
        >
          {profile.email}
        </Text>
      </Flex>

      {profile.discordUsername && (
        <Flex
          as={"a"}
          href={`https://discordapp.com/users/${profile.discordUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          align={"center"}
          gap={2}
          justify={"center"}
          _hover={{ textDecoration: "underline", cursor: "pointer" }}
        >
          <BsDiscord />
          <Text fontSize="14px" color="firma.shade">
            {profile.discordUsername}
          </Text>
        </Flex>
      )}

      {profile.linkedInLink && (
        <Flex
          as={"a"}
          href={profile.linkedInLink}
          target="_blank"
          rel="noopener noreferrer"
          align={"center"}
          gap={2}
          justify={"center"}
          _hover={{ textDecoration: "underline", cursor: "pointer" }}
        >
          <BsLinkedin />
          <Text fontSize="14px" color="firma.shade">
            {profile.linkedInLink}
          </Text>
        </Flex>
      )}
    </Box>
  )
}
