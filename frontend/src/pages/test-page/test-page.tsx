import { Heading, Button, Text, Flex, Divider } from "@chakra-ui/react"

import { PageContainer } from "../../components/page-container"
import { ColorPalette } from "./components/color-palette"

export const TestPage = () => {
  return (
    <PageContainer>
      <Heading>Test Page</Heading>
      <Divider pt={10} />
      <Text pt={10}>Buttons</Text>
      <Flex pt={5}>
        <Button>Normal Button</Button>
        <Button variant={"white"}>variant="white" ?</Button>
        <Button variant={"orange"}>variant="orange"</Button>
        <Button variant={"green"}>variant="green"</Button>
        <Button size={"sm"}>sm</Button>
        <Button size={"md"}>md</Button>
        <Button size={"lg"}>lg</Button>
      </Flex>
      <Divider pt={10} />
      <Flex pt={5}>
        <ColorPalette color="firma.main" />
        <ColorPalette color="firma.orange" />
        <ColorPalette color="firma.green" />
        <ColorPalette color="firma.red" />
        <ColorPalette color="firma.current" />
        <ColorPalette color="firma.shade" />
        <ColorPalette color="firma.footer" />
        <ColorPalette color="firma.whiteBg" />
      </Flex>
      <Divider pt={10} />
    </PageContainer>
  )
}
