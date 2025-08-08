import { ArrowRightIcon } from "@chakra-ui/icons"
import { Box, Image, Link, Text } from "@chakra-ui/react"
import { useState } from "react"

type LinksProps = {
  id: string
  src: string
  text: string
  href: string
  position?: string
  zIndex?: number
  disabled?: boolean
}

export const Links = ({
  id,
  src,
  text,
  href,
  disabled = false,
}: LinksProps) => {
  const [isHovering, setIsHovering] = useState(false)

  function handleMouseEnter() {
    if (!disabled) setIsHovering(true)
  }
  function handleMouseLeave() {
    if (!disabled) setIsHovering(false)
  }

  return (
    <>
      <Link
        href={href}
        key={id}
        mx="11px"
        flex="1"
        onMouseEnter={() => handleMouseEnter()}
        onMouseLeave={() => handleMouseLeave()}
        pointerEvents={disabled ? "none" : "auto"}
      >
        <Box
          position="relative"
          display="inline-block"
          width="100%"
          height="100%"
          borderColor="firma.main"
          // borderWidth={isHovering ? "3px" : "0px"}
        >
          {disabled && (
            <Box
              position="absolute"
              top={0}
              left={0}
              width="100%"
              height="100%"
              bg="gray.700"
              opacity={0.5}
              zIndex={1}
            />
          )}
          <Image src={src} width="100%" height="100%" objectFit="cover" />
          <Text
            position="absolute"
            top="90%"
            left="50%"
            transform="translate(-50%, -50%)"
            color="white"
            fontSize="lg"
            fontWeight="bold"
            transition="opacity 0.3s ease-in-out"
            whiteSpace="nowrap"
          >
            {text} {isHovering && <ArrowRightIcon color="firma.main" />}
          </Text>
        </Box>
      </Link>
    </>
  )
}
