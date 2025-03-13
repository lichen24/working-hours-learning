import { Thead, Tr, Th } from "@chakra-ui/react"

interface GridHeaderProps {
  viewMode: "course" | "year"
}

export const GridHeader = ({ viewMode }: GridHeaderProps) => {
  if (viewMode === "course") {
    return (
      <Thead bg="#F8F9FA">
        <Tr>
          <Th
            rowSpan={2}
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            No
          </Th>
          <Th
            rowSpan={2}
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Name
          </Th>
          <Th
            colSpan={3}
            textAlign="center"
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Application Submitted by Student
          </Th>
          <Th
            colSpan={3}
            textAlign="center"
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Current Project Status
          </Th>
          <Th
            rowSpan={2}
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Notes
          </Th>
          <Th rowSpan={2} p="8px" border="1px solid #EBEDF0" bg="#F8F9FA" />
        </Tr>
        <Tr>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Primary
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Secondary
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Tertiary
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Project 1
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Project 2
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Project 3
          </Th>
        </Tr>
      </Thead>
    )
  } else {
    return (
      <Thead bg="#F8F9FA">
        <Tr>
          <Th
            rowSpan={2}
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            No
          </Th>
          <Th
            rowSpan={2}
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Name
          </Th>
          <Th
            colSpan={4}
            textAlign="center"
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Application Submitted by Student
          </Th>
          <Th
            colSpan={4}
            textAlign="center"
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Current Project Status
          </Th>
          <Th rowSpan={2} p="8px" border="1px solid #EBEDF0" bg="#F8F9FA" />
        </Tr>
        <Tr>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Primary
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Secondary
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Tertiary
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Course
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Project 1
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Project 2
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Project 3
          </Th>
          <Th
            p="8px"
            border="1px solid #EBEDF0"
            bg="#F8F9FA"
            fontFamily="Poppins"
            fontWeight="600"
            fontSize="14px"
            color="#847B8B"
          >
            Notes
          </Th>
        </Tr>
      </Thead>
    )
  }
}

export default GridHeader
