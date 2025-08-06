import { OpenPositionOnProject } from "@/types/project/response"
import { Box, Button, Table, Tbody, Td, Th, Thead, Tr } from "@chakra-ui/react"

interface Props {
  openPositions: OpenPositionOnProject[]
}

export const ProjectOpenPositionsTable = ({ openPositions }: Props) => {
  const headers = ["Role", "Required Skills", "Available Positions"]

  return (
    <Box>
      <Table
        size="lg"
        w="200"
        sx={{
          "th, td": {
            border: "1px solid #EBEDF0",
            p: "8px",
            fontSize: "14px",
            minW: "40",
          },
        }}
      >
        <Thead backgroundColor={"#F8F9FA"}>
          <Tr>
            {headers.map((header, index) => (
              <Th
                key={index}
                fontWeight="400"
                fontSize="14px"
                lineHeight="21px"
                textTransform="none"
                color="#847B8B"
              >
                {header}
              </Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {openPositions.map((position, index) => (
            <Tr key={index}>
              <Td>{position.role}</Td>
              <Td>
                {position.skills.map((skill, idx) =>
                  idx !== position.skills.length - 1 ? (
                    <Button
                      key={idx}
                      bg="#F8F9FA"
                      borderColor={"#E9ECEF"}
                      textColor={"black"}
                    >
                      {skill.name}{" "}
                    </Button>
                  ) : (
                    <Button
                      key={idx}
                      bg="#F8F9FA"
                      borderColor={"#E9ECEF"}
                      textColor={"black"}
                    >
                      {skill.name}{" "}
                    </Button>
                  )
                )}
              </Td>
              <Td>{position.count}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  )
}
