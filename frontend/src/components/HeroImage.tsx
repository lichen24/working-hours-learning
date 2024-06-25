import { Image } from "@chakra-ui/react"

export const HeroImage = ({ img }: { img: string }) => {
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
