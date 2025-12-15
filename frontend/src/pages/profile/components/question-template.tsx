import {
  Box,
  Flex,
  FormControl,
  FormLabel,
  Radio,
  RadioGroup,
  Stack,
} from "@chakra-ui/react"
import { useState } from "react"

type Option = {
  value: string
  label: string
}

type QuestionTemplateProps = {
  questionNumber: number
  questionText: string
  options: Option[]
  onChange?: (value: string) => void
}

const QuestionTemplate = ({
  questionNumber,
  questionText,
  options,
  onChange,
}: QuestionTemplateProps) => {
  const [selected, setSelected] = useState("")

  const handleChange = (value: string) => {
    setSelected(value)
    onChange?.(value)
  }

  return (
    <Flex direction="column" w="100%" align="center" mb={8}>
      <Box w="100%" maxW="1000px">
        <FormLabel fontWeight="600" mb={4}>
          {questionNumber}. {questionText}
        </FormLabel>

        <Box
          bg="#f0f0f0"
          p={6}
          borderRadius="10px"
          mb={6}
          w="100%"
          maxW="1000px"
        >
          <FormControl isRequired>
            <RadioGroup value={selected} onChange={handleChange}>
              <Stack direction="column" spacing={2}>
                {options.map((opt) => (
                  <Radio
                    key={opt.value}
                    value={opt.value}
                    size="md"
                    bg="#F8F9FA"
                    borderRadius="10px"
                    border="1px solid #ccc"
                    _hover={{ bg: "#EDF2F7" }}
                    _focus={{ outline: "3px solid var(--color-primary)" }}
                  >
                    {opt.label}
                  </Radio>
                ))}
              </Stack>
            </RadioGroup>
          </FormControl>
        </Box>
      </Box>
    </Flex>
  )
}

export const SelfAssessmentQuestions = () => {
  return (
    <Flex
      direction="column"
      justify="center"
      align="center"
      minH="100vh"
      px={4}
      bg="#ffffff"
    >
      <QuestionTemplate
        questionNumber={1}
        questionText="Grade your activity in the project."
        options={[
          {
            value: "5",
            label:
              "5 (I was always active, did everything what was asked for and even more; I made good suggestions/ recommendations, which were acted on)",
          },
          { value: "4", label: "4 (Active and valuable member of the team)" },
          {
            value: "3",
            label:
              "3 (I did my job well, could be a bit more active, but was still a valuable member of the team)",
          },
          { value: "2", label: "2 (I think I have room for improvement)" },
          {
            value: "1",
            label:
              "1 (I think I was mainly passive in doing and communication)",
          },
          { value: "0", label: "0 (Fail)" },
        ]}
        onChange={(answer) => console.log("Answer to Q1:", answer)}
      />

      <QuestionTemplate
        questionNumber={2}
        questionText="Grade your overall performance in the project."
        options={[
          { value: "5", label: "5 (Excellent)" },
          { value: "4", label: "4 (Very Good)" },
          { value: "3", label: "3 (Good)" },
          { value: "2", label: "2 (Satisfactory)" },
          { value: "1", label: "1 (Poor)" },
          { value: "0", label: "0 (Fail)" },
        ]}
        onChange={(answer) => console.log("Answer to Q2:", answer)}
      />
    </Flex>
  )
}
