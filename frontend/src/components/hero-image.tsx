import { Image, Box } from "@chakra-ui/react"

interface Props {
  img: string
}

export const HeroImage = ({ img }: Props) => {
  return (
    <Image
      src={img}
      alt="Hero image"
      zIndex={-1}
      width="full"
      minHeight="200px"
      objectFit="cover"
    />
  )
}
