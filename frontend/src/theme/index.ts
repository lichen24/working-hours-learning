import { extendTheme } from "@chakra-ui/react"
import { Button } from "./components/button"
import { Card } from "./components/card"
import { Heading } from "./components/heading"
import { IconButton } from "./components/iconButton"
import { Menu } from "./components/menu"
import { Modal } from "./components/modal"
import { Popover } from "./components/popover"
import { colors } from "./foundations/colors"
import { fonts } from "./foundations/fonts"
import { radii } from "./foundations/radii"
import { styles } from "./styles"

const overrides = {
  styles,
  colors,
  fonts,
  radii,
  components: {
    Button,
    Card,
    Heading,
    IconButton,
    Modal,
    Popover,
    Menu,
  },
}

export default extendTheme(overrides)
