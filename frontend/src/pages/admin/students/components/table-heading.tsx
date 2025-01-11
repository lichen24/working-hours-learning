import { Th, Img, Flex } from "@chakra-ui/react"
import OrderIcon from "../../../../assets/admin-order-icon.png"

interface Props {
  title: string
  icon?: boolean
}

export const TableHead = ({ title, icon }: Props) => {
  return (
    <Th
      fontWeight="400"
      fontSize="14px"
      lineHeight="21px"
      textTransform="none"
      color="#847B8B"
    >
      <Flex gap="5px">
        {title}
        {icon && (
          <Img src={OrderIcon} alt="Change order icon" h="18px" w="18px" />
        )}
      </Flex>
    </Th>
  )
}
