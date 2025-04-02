import { Box, Button, Flex, Icon, Input, Text, Img } from "@chakra-ui/react"
import { useRef } from "react"
import { FiUploadCloud } from "react-icons/fi"
import ImageIcon from "@/assets/admin-image-upload.png"

interface Props {
  onFileChange: (file: File | null) => void
}

export const CustomFileUpload = ({ onFileChange }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    onFileChange(file)
  }

  return (
    <Flex
      align="center"
      bg="#F5F7FA"
      borderRadius="150px"
      px="16px"
      h="52px"
      w="254px"
      justify="space-between"
      cursor="pointer"
      onClick={handleClick}
    >
      <Box
        bg="#D9D9D9"
        h="32px"
        w="118px"
        px="12px"
        py="8px"
        borderRadius="10px"
        color="#5C6066"
        fontSize="16px"
        fontWeight="500"
        textDecoration="underline"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        Choose File
      </Box>
      <Img src={ImageIcon} alt="Image Icon" h="28px" w="31px" />
      <Input
        type="file"
        accept="image/*"
        onChange={handleChange}
        ref={inputRef}
        display="none"
      />
    </Flex>
  )
}
