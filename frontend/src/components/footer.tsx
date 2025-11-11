import { useAuth } from "@/hooks/use-auth"
import { EmailIcon, InfoIcon, PhoneIcon } from "@chakra-ui/icons"
import {
  Box,
  Flex,
  Icon,
  Image,
  Link,
  ListItem,
  Text,
  UnorderedList,
} from "@chakra-ui/react"
import footerthefirma from "../assets/firmaLogoBright.png"
import footerturkuamk from "../assets/turkuamkLogoBright.png"

export const Footer = () => {
  const { user } = useAuth()

  return (
    <Box bg="firma.footer" color="firma.shade" px={["8", "0"]}>
      <Box maxWidth="1400px" width={["100%", "95%"]} m="auto" pt="12">
        <Flex
          alignItems="left"
          justifyContent="space-between"
          m="auto"
          gap="5"
          flexDirection={["column", "row"]}
          flexWrap={["wrap", "nowrap"]}
        >
          <Box flexBasis="0" flexGrow={1.5}>
            <Link href="/" textDecoration="none">
              <Text color="firma.main" fontSize="33px" fontWeight="800" mb="3">
                Project Gate
              </Text>
            </Link>
            <Text lineHeight={8} maxWidth="400px">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque pulvinar reque in justo finibus, vel molis dui
              sodales.
            </Text>
          </Box>
          <Box flexBasis="0" flexGrow={1}>
            <Text color="white" mb="3" fontWeight="bold">
              Sitemap
            </Text>
            <UnorderedList spacing={3} listStyleType="none" m={0}>
              <ListItem>
                <Link href="/projects"> Projects </Link>
              </ListItem>
              <ListItem>
                <Link href="/staff"> Staff </Link>
              </ListItem>
              <ListItem>
                <Link href="/events"> Social Media and Events </Link>
              </ListItem>
              <ListItem>
                <Link href={`/profile/${user?.id}?tab=current`}>
                  My Projects
                </Link>
              </ListItem>
            </UnorderedList>
          </Box>
          <Box flexBasis="0" flexGrow={1}>
            <Text color="white" mb="3" fontWeight="bold">
              Sitemap
            </Text>
            <UnorderedList spacing={3} listStyleType="none" m={0}>
              <ListItem>
                <Link href="/"> Playbook </Link>
              </ListItem>
              <ListItem>
                <Link href="/faq"> FAQS </Link>
              </ListItem>
              <ListItem>
                <Link href="/privacy"> Privacy Policy </Link>
              </ListItem>
              <ListItem>
                <Link href="/accessibility"> Accessibility Statement </Link>
              </ListItem>
            </UnorderedList>
          </Box>
          <Box flexBasis="0" flexGrow={1}>
            <Text color="white" mb="3" fontWeight="bold">
              Contact US
            </Text>
            <UnorderedList spacing={3} listStyleType="none" m={0}>
              <ListItem>
                <Icon as={PhoneIcon} mr={2} color="firma.main" /> +358 44
                9072080
              </ListItem>
              <ListItem>
                <Icon as={EmailIcon} mr={2} color="firma.main" />{" "}
                thefirma@edu.turkuamk.fi
              </ListItem>
              <ListItem>
                <Icon as={InfoIcon} mr={2} color="firma.main" /> Joukahaisenkatu
                3-5, 20520 Turku
              </ListItem>
            </UnorderedList>
          </Box>
        </Flex>
        <Flex justifyContent={"space-between"} mt={7}>
          <Box mb={8} justifyContent={"flex-start"}>
            <Link href="https://thefirma.fi/">
              <Image src={footerthefirma} alt="theFIRMA logo" />
            </Link>
          </Box>
          <Box mb={8} justifyContent={"flex-end"}>
            <Link href="https://www.tuas.fi/en/">
              <Image
                src={footerturkuamk}
                alt="Turku University of Applied Sciences logo"
              />
            </Link>
          </Box>
        </Flex>
        <Flex justifyContent="left" alignItems="center" borderTop="1px solid">
          <Box>
            <Text p={4}>
              © Project Gate {new Date().getFullYear()}. All rights reserved.
            </Text>
          </Box>
        </Flex>
      </Box>
    </Box>
  )
}
