import { Box, Flex, Image, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { BsDiscord, BsLinkedin } from "react-icons/bs"
import { StaffProfile } from "../../../types/staff"
import { useEffect } from "react"

interface Props {
  profile: StaffProfile
}

export const StaffCard = ({ profile }: Props) => {
  useEffect(() => {
    const logProfile = () => {
      console.log(profile)
    }

    logProfile()
  }, [])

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
        <Text fontSize="14px" color="firma.shade">
          {/* {profile.email} */}
          @edu.turkuamk.fi
        </Text>
      </Flex>

      <Flex
        align={"center"}
        justify={"center"}
        gap={3}
        fontSize={"18px"}
        mt={"4px"}
      >
        {/* <BsAt fontSize={"24px"} /> */}
        <BsDiscord style={{ marginRight: "4px" }} />
        <BsLinkedin />
      </Flex>

      {/* These are commented out since the final design hasn't been accepted yet */}

      {/* {profile.discordUsername && (
        <Flex align={"center"} gap={2} justify={"center"}>
          <BsDiscord />
          <Text fontSize="14px" color="firma.shade">
            Discord
          </Text>
        </Flex>
      )}

      {profile.linkedInLink && (
        <Flex align={"center"} gap={2} justify={"center"}>
          <BsLinkedin />
          <Text fontSize="14px" color="firma.shade">
            LinkedIn
          </Text>
        </Flex>
      )} */}
    </Box>
  )
}
