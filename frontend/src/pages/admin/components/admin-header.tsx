import { Box, Button, Flex, Text } from "@chakra-ui/react"
import { ReactNode } from "react"
interface AdminHeaderProps {
  title: string
  onButtonClick?: () => void
  buttonText?: ReactNode
}

/** Admin Header
 * Displays a title and an optional button for admin pages.
 * REUSABLE COMPONENT
 */

export const AdminHeader = ({
  title,
  onButtonClick,
  buttonText,
}: AdminHeaderProps) => {
  return (
    <Box mt={4} mb={8}>
      <Flex justifyContent="space-between" alignItems="center">
        <Text
          color="#000000"
          fontStyle="Poppins"
          fontSize="35px"
          fontWeight={600}
        >
          {title}
        </Text>
        {buttonText && onButtonClick && (
          <Button onClick={onButtonClick}>{buttonText}</Button>
        )}
      </Flex>
    </Box>
  )
}
