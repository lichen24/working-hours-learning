import { Flex, Image } from "@chakra-ui/react"
import defaultProfileBg from "../../../assets/default-profile-bg.png"
import { Profile } from "../../../types/profile"

interface Props {
  profile: Profile
}

export const ProfileBackground = ({ profile }: Props) => {
  const name = `${profile.firstName} ${profile.lastName}`

  return (
    <Flex direction={"column"} position={"relative"}>
      <Flex h={"200px"}>
        <Image src={defaultProfileBg} alt={name} />

        {/* Change profile background - for later versions */}
        {/* <IconButton
          aria-label="Change profile background"
          icon={<EditIcon />}
          position={"absolute"}
          right={"10px"}
          bottom={"5px"}
          mt={"100px"}
          variant={"white"}
        /> */}
      </Flex>
    </Flex>
  )
}
