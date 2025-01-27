import { Th, Tr, Img, Flex, Checkbox, Text } from "@chakra-ui/react"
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
        <Text>{title}</Text>
        {icon && (
          <Img src={OrderIcon} alt="Change order icon" h="18px" w="18px" />
        )}
      </Flex>
    </Th>
  )
}

export const ActiveStudentsHeaders = () => (
  <>
    <Th w="10px">
      <Checkbox size="md" defaultChecked disabled />
    </Th>
    <TableHead title="No" />
    <TableHead title="Name" icon />
    <TableHead title="Email address" />
    <TableHead title="Available For Project" icon />
    <TableHead title="Studying" />
    <TableHead title="Course" />
    <TableHead title="Graduated" />
    <TableHead title="Action" />
  </>
)

export const GraduatedStudentsHeaders = () => (
  <>
    <TableHead title="No" />
    <TableHead title="Name" icon />
    <TableHead title="Email address" />
    <TableHead title="Studied" />
    <TableHead title="Graduated" />
  </>
)
