import { SkillType } from "@/types/skill/enums"
import {
  Box,
  Flex,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Text,
} from "@chakra-ui/react"

interface InputFieldProps {
  placeholder: string
  type: string
  label: string
  width?: string
}

export const InputField = ({ placeholder, type, label }: InputFieldProps) => {
  return (
    <Box mt="2">
      <Flex justifyContent="flex-start" fontWeight="500" lineHeight="14px">
        <Text textAlign="left" color="#2B2E48" mb="10px" fontSize="14px">
          {label}
        </Text>
        <Text color="firma.red">*</Text>
      </Flex>

      <Input
        placeholder={placeholder}
        type={type}
        bg="#F5F7FA"
        border="1px solid #EBEDF0"
        borderRadius="16px"
        fontSize="16px"
        h="52px"
        w="292px"
        pl="20px"
        _placeholder={{ color: "#AEB4BD" }}
        mb="0px"
        lineHeight="24px"
        fontWeight="500"
      />
    </Box>
  )
}

interface TextFieldLabelProps {
  label: string
  width?: string
}

export const TextFieldLabel = ({
  label,
  width = "100%",
}: TextFieldLabelProps) => {
  return (
    <Box width={width} mt="2">
      <Flex justifyContent="flex-start" fontWeight="500" lineHeight="14px">
        <Text
          textAlign="left"
          color="#2B2E48"
          mb="10px"
          fontSize="14px"
          fontWeight="500"
          lineHeight="14px"
        >
          {label}
        </Text>
        <Text color="firma.red">*</Text>
      </Flex>
    </Box>
  )
}

interface SkillInputFieldProps {
  skillType: SkillType
  onSkillChange: (value: SkillType) => void
}

const SkillBox = ({
  value,
  skillType,
  onSkillChange,
  label,
}: {
  value: SkillType
  skillType: string
  onSkillChange: (value: SkillType) => void
  label: string
}) => {
  return (
    <Box
      borderRadius="30px"
      border={skillType === value ? "2px solid #5A75F2" : "2px solid #EBEDF0"}
      bg={skillType === value ? "#EBF4FF" : "#F5F7FA"}
      p="12px"
      color={skillType === value ? "#6473FF" : "#AEB4BD"}
      w="180px"
      display="flex"
      alignItems="center"
      justifyContent="center"
      position="relative"
      left="40px"
      onClick={() => onSkillChange(value)}
    >
      <Radio
        value={value}
        colorScheme="blue"
        position="absolute"
        left="-25px"
      />
      <Text
        fontSize="16px"
        fontFamily="Poppins"
        fontWeight="500"
        lineHeight="15px"
        pointerEvents="none"
      >
        {label}
      </Text>
    </Box>
  )
}

// Main SkillInputField Component
export const SkillInputField = ({
  skillType,
  onSkillChange,
}: SkillInputFieldProps) => {
  return (
    <Box>
      <RadioGroup value={skillType} onChange={onSkillChange}>
        <Stack direction="column" spacing={4}>
          <SkillBox
            value={SkillType.SOFTSKILL}
            skillType={skillType}
            onSkillChange={onSkillChange}
            label="Soft Skill"
          />
          <SkillBox
            value={SkillType.TECHNOLOGY}
            skillType={skillType}
            onSkillChange={onSkillChange}
            label="Technical Skill"
          />
        </Stack>
      </RadioGroup>
    </Box>
  )
}
