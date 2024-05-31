import React from "react"
import { Box, Flex, Text, Link, Icon } from "@chakra-ui/react"
import { EmailIcon, PhoneIcon, InfoIcon } from "@chakra-ui/icons"
import footerthefirma from "../assets/footerthefirma.png"
import footerturkuamk from "../assets/footerturkuamk.png"

const Footer: React.FC = () => {
  return (
    <Box bg="#0a0d26" color="#ffffff" py={12}>
      <Box maxW="1200px" mx="auto" px={4}>
        <Flex
          flexDirection={{ base: "column", md: "row" }}
          gap={8}
          justifyContent="space-between"
          alignItems="flex-start"
          textAlign={{ base: "center", md: "left" }}
        >
          <Box flex={{ base: "0 0 100%", md: "1" }}>
            <Link href="/" color="inherit" textDecoration="none">
              <Text
                fontFamily="Poppins, sans-serif"
                fontSize="2xl"
                fontWeight="bold"
                color="firma.main"
              >
                Project Gate
              </Text>
            </Link>
            <Text mt={4} maxW="300px">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque pulvinar neque in justo finibus, vel mollis dui
              sodales.
            </Text>
            <Box mt={4}>
              <Link
                href="https://thefirma.fi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={footerthefirma} alt="theFIRMA logo" />
              </Link>
            </Box>
          </Box>
          <Box flex="1">
            <Text fontSize="lg" mb={4} fontWeight="bold">
              Sitemap
            </Text>
            <Text mb={2}>
              <Link href="#" color="inherit">
                Projects
              </Link>
            </Text>
            <Text mb={2}>
              <Link href="#" color="inherit">
                Staff
              </Link>
            </Text>
            <Text mb={2}>
              <Link href="#" color="inherit">
                Social Media and Events
              </Link>
            </Text>
            <Text>
              <Link href="#" color="inherit">
                My Projects
              </Link>
            </Text>
          </Box>
          <Box flex="1">
            <Text fontSize="lg" mb={4} fontWeight="bold">
              Contact Us
            </Text>
            <Text mb={2}>
              <Icon as={PhoneIcon} mr={2} />
              +358 44 9072080
            </Text>
            <Text mb={2}>
              <Icon as={EmailIcon} mr={2} />
              info@projectgate.com
            </Text>
            <Text mb={2}>
              <Icon as={InfoIcon} mr={2} />
              Joukahaisenkatu 3-5, 20520 Turku
            </Text>
            <Box mt={4}>
              <Link
                href="https://www.tuas.fi/en/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={footerturkuamk}
                  alt="Turku University of Applied Sciences logo"
                />
              </Link>
            </Box>
          </Box>
        </Flex>
        <Box
          borderTop="1px solid #8385a457"
          mt={8}
          py={4}
          textAlign="center"
          color="#8385a4"
          opacity={0.6}
          fontSize="14px"
          lineHeight="21px"
        >
          ©Project Gate {new Date().getFullYear()}. All Rights reserved.
        </Box>
      </Box>
    </Box>
  )
}

export default Footer
