import { Tbody, Tr, Td, IconButton } from "@chakra-ui/react"
import { ExtendedApplicant } from "@/types/profile"
import { FiEye } from "react-icons/fi"

interface GridBodyProps {
  group: { items: ExtendedApplicant[] }
  viewMode: "course" | "year"
}

export const GridBody = ({ group, viewMode }: GridBodyProps) => (
  <Tbody>
    {group.items.map((applicant, idx3) => (
      <Tr
        key={applicant.id}
        fontFamily="Poppins"
        fontWeight="400"
        fontSize="14px"
        lineHeight="1"
        textTransform="capitalize"
        letterSpacing="0"
        color="#2B2E48"
        border="1px solid #EBEDF0"
      >
        <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
          {idx3 + 1}
        </Td>
        <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
          {applicant.firstName} {applicant.lastName}
        </Td>
        {viewMode === "course" ? (
          <>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.primary}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.secondary}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.tertiary}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.project1}
            </Td>
          </>
        ) : (
          <>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.primary}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.secondary}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.tertiary}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.course || "-"}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.project1}
            </Td>
          </>
        )}
        {viewMode === "year" ? (
          <>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.project2}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.project3}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.notes || "N/A"}
            </Td>
          </>
        ) : (
          <>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.project2}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.project3}
            </Td>
            <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
              {applicant.notes || "N/A"}
            </Td>
          </>
        )}
        <Td p="8px" border="1px solid #EBEDF0" bg="#F8F9FA">
          <IconButton
            icon={<FiEye />}
            aria-label="View Profile"
            size="sm"
            variant="ghost"
            color="#2B2E48"
            _hover={{ bg: "transparent" }}
            sx={{ width: "20px", height: "20px" }}
          />
        </Td>
      </Tr>
    ))}
  </Tbody>
)

export default GridBody
