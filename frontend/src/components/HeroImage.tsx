import { Image } from "@chakra-ui/react"

interface HeroImageProps {
  img: string
}

export const HeroImage: React.FC<HeroImageProps> = ({ img }) => {
  return (
    <Image
      src={img}
      alt="Projects page hero image"
      zIndex={-1}
      style={{
        width: "100%",
        minHeight: "200px",
        objectFit: "cover",
      }}
    />
  )
}
