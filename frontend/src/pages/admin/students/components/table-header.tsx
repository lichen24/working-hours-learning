import { Th, Tr, Img, Flex, Checkbox, Text } from "@chakra-ui/react"
import OrderIcon from "../../../../assets/admin-order-icon.png"

interface Props {
  title: string
  icon?: boolean
}

export const TableHeader = ({ title, icon }: Props) => {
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
  <Tr>
    <Th w="10px">
      <Checkbox size="md" defaultChecked disabled />
    </Th>
    <TableHeader title="No" />
    <TableHeader title="Name" icon />
    <TableHeader title="Email address" />
    <TableHeader title="Available For Project" icon />
    <TableHeader title="Studying" />
    <TableHeader title="Course" />
    <TableHeader title="Graduated" />
    <TableHeader title="Action" />
  </Tr>
)

export const GraduatedStudentsHeaders = () => (
  <Tr>
    <TableHeader title="No" />
    <TableHeader title="Name" icon />
    <TableHeader title="Email address" />
    <TableHeader title="Studied" />
    <TableHeader title="Graduated" />
  </Tr>
)
