import { Flex, Image, Link, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import defaultAvatar from "../../../assets/staffAvatar1.png"
import { StaffProfile } from "../../../types/staff"

interface Props {
  staff: StaffProfile
}

export const StaffCard = ({ staff }: Props) => {
  const [imageUrl, setImageUrl] = useState<string>(defaultAvatar)

  useEffect(() => {
    const loadImage = async () => {
      if (staff.profilePicture) {
        try {
          const img = await import(`${staff.profilePicture}`)
          setImageUrl(img.default)
        } catch (error) {
          setImageUrl(defaultAvatar)
        }
      } else {
        setImageUrl(defaultAvatar)
      }
    }

    loadImage()
  }, [staff.profilePicture])

  return (
    <Flex
      w="180px"
      h="300px"
      mx="16px"
      mb="15px"
      borderRadius="0px"
      direction="column"
      textAlign="center"
    >
      <Image
        src={imageUrl}
        h="180px"
        borderRadius="100%"
        objectFit="cover"
        objectPosition="0 0"
      ></Image>
      <Text marginTop="10px">
        {staff.lastName} {staff.firstName}
      </Text>
      <Link fontSize="14px" color="firma.shade">
        {staff.email}
      </Link>
      <Link fontSize="14px" color="firma.shade">
        {staff.discord}
      </Link>
      <Link fontSize="14px" color="firma.shade">
        {staff.linkedIn}
      </Link>
    </Flex>
  )
}
