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
import footerthefirma from "../assets/footer-thefirma.png"
import footerturkuamk from "../assets/footer-turkuamk.png"

export const Footer = () => {
  return (
    <Box bg="firma.footer" color="firma.shade" px={20} pt={10}>
      <Flex alignItems="left" justifyContent="space-between" p={5}>
        <Box maxWidth="25%">
          <Link href="/" textDecoration="none">
            <Text color="firma.main" fontWeight="700" fontSize="2xl" mb="2">
              Project Gate
            </Text>
          </Link>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Pellentesque pulvinar reque in justo finibus, vel molis dui sodales.
          </Text>
        </Box>
        <Box maxWidth="25%">
          <Text color="white" mb="3" fontWeight="bold">
            Sitemap
          </Text>
          <UnorderedList spacing={1} listStyleType="none" m={0}>
            <ListItem>
              <Link href="//"> Projects </Link>
            </ListItem>
            <ListItem>
              <Link href="//"> Staff </Link>
            </ListItem>
            <ListItem>
              <Link href="//"> Social Media and Events </Link>
            </ListItem>
            <ListItem>
              <Link href="//"> My Projects </Link>
            </ListItem>
          </UnorderedList>
        </Box>
        <Box maxWidth="25%">
          <Text color="white" mb="3" fontWeight="bold">
            Sitemap
          </Text>
          <UnorderedList spacing={1} listStyleType="none" m={0}>
            <ListItem>
              <Link href="//"> Playbook </Link>
            </ListItem>
            <ListItem>
              <Link href="//"> FAQS </Link>
            </ListItem>
          </UnorderedList>
        </Box>
        <Box maxWidth="25%">
          <Text color="white" mb="3" fontWeight="bold">
            Contact US
          </Text>
          <UnorderedList spacing={1} listStyleType="none" m={0}>
            <ListItem>
              <Icon as={PhoneIcon} mr={2} color="firma.main" /> +358 44 9072080
            </ListItem>
            <ListItem>
              <Icon as={EmailIcon} mr={2} color="firma.main" />
              info@projectgate.com
            </ListItem>
            <ListItem>
              <Icon as={InfoIcon} mr={2} color="firma.main" /> Joukahaisenkatu
              3-5, 20520 Turku
            </ListItem>
          </UnorderedList>
        </Box>
      </Flex>
      <Flex justifyContent={"space-between"}>
        <Box mb={8} justifyContent={"flex-start"}>
          <Link href="/">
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
        <Text p={4}>© Project Gate. All rights reserved.</Text>
      </Flex>
    </Box>
  )
}
