import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Box, Button, Flex, Image, Text, useClipboard } from "@chakra-ui/react"
import { BiMailSend } from "react-icons/bi"
import { BsDiscord, BsLinkedin } from "react-icons/bs"
import { GoMail } from "react-icons/go"
import { StaffProfile } from "@/types/staff/response"
import { userAPI } from "@/services/API/user.ts"

interface Props {
  profile: StaffProfile
}

const profilePictureQuery = (profile: StaffProfile) => ({
  queryKey: ["staff", profile],
  queryFn: () => userAPI.getProfileImageById(profile.id),
})

export const StaffCard = ({ profile }: Props) => {
  const { onCopy: onCopyEmail } = useClipboard(profile.account.username)
  const { onCopy: onCopyDiscord } = useClipboard(profile.discordUsername || "")
  const [isHoveringEmail, setIsHoveringEmail] = useState(false)
  const [isHoveringDiscord, setIsHoveringDiscord] = useState(false)
  const [isHoveringlinkedIn, setIsHoveringLinkedIn] = useState(false)
  const { data: profilePicture } = useQuery(profilePictureQuery(profile))

  return (
    <Box
      w="180px"
      h={"261px"}
      mx="30px"
      my={"15px"}
      textAlign="center"
      alignItems="center"
      justifyContent="center"
    >
      <Image
        src={`data:image/svg+xml;utf8,${encodeURIComponent(profilePicture || "")}`}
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

      <Box
        position="relative"
        onMouseEnter={() => setIsHoveringEmail(true)}
        onMouseLeave={() => setIsHoveringEmail(false)}
      >
        <Text
          as={"a"}
          href={`mailto:${profile.account.username}`}
          target="_blank"
          rel="noopener noreferrer"
          fontSize={"14px"}
          color={"firma.shade"}
          _hover={{ textDecoration: "underline", cursor: "pointer" }}
          position="relative"
          zIndex={1}
          display={"flex"}
          justifyContent={"center"}
        >
          <Flex pt={"3px"} pr={"6px"}>
            <BiMailSend size={"18px"} color="#3399FF" />
          </Flex>
          @Email
        </Text>

        {isHoveringEmail && (
          <Flex
            position="absolute"
            top="-25px"
            left="50%"
            transform="translateX(-50%)"
            zIndex={2}
            bg="rgba(0, 0, 0, 0.8)"
            p={2}
            borderRadius="md"
            shadow="md"
            display="flex"
            flexDirection="row"
            alignItems="center"
            gap={0}
            h={"30px"}
          >
            <Button
              aria-label="Copy Email"
              size="sm"
              onClick={onCopyEmail}
              variant={"ghost"}
              pr={"8px"}
              m={"0px"}
              border={"0px"}
              _hover={{}}
              h={"30px"}
            >
              <Flex pt={"2px"}>
                <GoMail color="white" size={"15px"} />
              </Flex>
              <Text fontSize="11px" color={"white"} display={"flex"}>
                copy {profile.account.username}
              </Text>
            </Button>
            <Button
              as="a"
              href={`mailto:${profile.account.username}`}
              aria-label="Send Email"
              size="sm"
              variant={"ghost"}
              pl={"8px"}
              m={"0px"}
              border={"0px"}
              _hover={{}}
              borderLeft={"1px"}
              borderRadius={"0"}
              borderColor={"gray"}
              h={"30px"}
            >
              <Text fontSize="11px" color={"white"}>
                Send Email
              </Text>
            </Button>
          </Flex>
        )}
      </Box>

      {profile.discordUsername && (
        <Box
          position={"relative"}
          onMouseEnter={() => setIsHoveringDiscord(true)}
          onMouseLeave={() => setIsHoveringDiscord(false)}
        >
          <Flex
            as={"a"}
            onClick={onCopyDiscord}
            target="_blank"
            rel="noopener noreferrer"
            align={"center"}
            gap={2}
            justify={"center"}
            _hover={{ textDecoration: "underline", cursor: "pointer" }}
          >
            <BsDiscord color="#5769EB" />
            <Text fontSize="14px" color="firma.shade">
              Discord
            </Text>
          </Flex>

          {isHoveringDiscord && (
            <Flex
              position="absolute"
              top="-25px"
              left="50%"
              transform="translateX(-50%)"
              zIndex={2}
              bg="rgba(0, 0, 0, 0.8)"
              p={2}
              borderRadius="md"
              shadow="md"
              display="flex"
              flexDirection="row"
              alignItems="center"
              gap={0}
              h={"30px"}
            >
              <Button
                onClick={onCopyDiscord}
                aria-label="Go to Discord Profile"
                size="sm"
                variant={"ghost"}
                pl={"8px"}
                m={"0px"}
                border={"0px"}
                borderRadius={"0"}
                borderColor={"gray"}
                _hover={{}}
                h={"30px"}
              >
                <Text fontSize="11px" color={"white"}>
                  {profile.discordUsername}
                </Text>
              </Button>
            </Flex>
          )}
        </Box>
      )}

      {profile.linkedInLink && (
        <Box
          position={"relative"}
          onMouseEnter={() => setIsHoveringLinkedIn(true)}
          onMouseLeave={() => setIsHoveringLinkedIn(false)}
        >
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
            <Flex pl={"5px"}>
              <BsLinkedin size={"16px"} color="#0077B5" />
            </Flex>
            <Text fontSize="14px" color="firma.shade">
              LinkedIn
            </Text>
          </Flex>

          {isHoveringlinkedIn && (
            <Flex
              position="absolute"
              top="-25px"
              left="50%"
              transform="translateX(-50%)"
              zIndex={2}
              bg="rgba(0, 0, 0, 0.8)"
              p={2}
              borderRadius="md"
              shadow="md"
              display="flex"
              flexDirection="row"
              alignItems="center"
              gap={0}
              h={"30px"}
            >
              <Button
                as="a"
                href={profile.linkedInLink}
                aria-label="Go to Discord Profile"
                size="sm"
                variant={"ghost"}
                pl={"8px"}
                m={"0px"}
                border={"0px"}
                borderRadius={"0"}
                borderColor={"gray"}
                _hover={{}}
                h={"30px"}
              >
                <Text fontSize="11px" color={"white"}>
                  {profile.linkedInLink}
                </Text>
              </Button>
            </Flex>
          )}
        </Box>
      )}
    </Box>
  )
}
