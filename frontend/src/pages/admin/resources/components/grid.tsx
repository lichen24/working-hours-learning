import { Box, Heading, Table } from "@chakra-ui/react"
import { ExtendedApplicant } from "@/types/profile"
import { GridHeader } from "./grid-header"
import { GridBody } from "./grid-body"

interface GridProps {
  groupedApplicants: { title: string; items: ExtendedApplicant[] }[]
  headers: { title: string; width?: string }[]
  viewMode: "course" | "year"
}

export const Grid = ({ groupedApplicants, headers, viewMode }: GridProps) => {
  return (
    <>
      {groupedApplicants.map((group, idx) => (
        <Box
          key={idx}
          mb="32px"
          w="100%"
          bg="#F8F9FA"
          border="1px solid #EBEDF0"
          borderRadius="md"
          p="4"
        >
          <Heading
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            lineHeight="1"
            textTransform="capitalize"
            letterSpacing="0"
            mb="4"
            px="4"
            py="2"
            bg="#F8F9FA"
            color="#847B8B"
          >
            {group.title}
          </Heading>
          <Table variant="unstyled" size="md" w="100%">
            <GridHeader viewMode={viewMode} />
            <GridBody group={group} viewMode={viewMode} />
          </Table>
        </Box>
      ))}
    </>
  )
}

export default Grid
