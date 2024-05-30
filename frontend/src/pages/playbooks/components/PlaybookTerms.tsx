import { useState, useEffect } from "react"
import { Box, Center, Button, Container, useToast } from "@chakra-ui/react"
import ResponsiveTable from "./ResponsiveTable"
import {
  firmaPractices,
  hourTracking,
  learningGoals,
  workPlacement,
  finalSection,
} from "./PlaybookData"

interface PlaybookTermsProps {
  status: string
}

const PlaybookTerms: React.FC<PlaybookTermsProps> = ({ status }) => {
  const [checkedRows, setCheckedRows] = useState<{ [key: string]: boolean }>({})
  const [submitted, setSubmitted] = useState(false)
  const toast = useToast()

  // DEBUG CHECK ALL - REMOVE IN PRODUCTION
  const [keySequence, setKeySequence] = useState<string[]>([])
  useEffect(() => {
    const handleKeyDown = (event: React.KeyboardEvent) => {
      const key = event.key
      setKeySequence((prevKeys) => [...prevKeys, key].slice(-3))

      if (keySequence.join(",") === "ArrowUp,ArrowDown,ArrowUp") {
        checkAll()
        setKeySequence([])
      }
    }
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [keySequence])
  const checkAll = () => {
    const allRows = [
      ...firmaPractices.rows,
      ...hourTracking.rows,
      ...learningGoals.rows,
      ...(status === "intern" ? workPlacement.rows : []),
      ...finalSection(status).rows,
    ]

    const allChecked = allRows.every((row) => checkedRows[row.number])

    if (!allChecked) {
      const newCheckedRows = allRows.reduce(
        (acc: { [key: string]: boolean }, row) => {
          acc[row.number] = true
          return acc
        },
        {}
      )

      setCheckedRows(newCheckedRows)
    }
  }
  // DEBUG CHECK ENDS HERE

  const handleCheckboxChange = (number: string, checked: boolean) => {
    setCheckedRows((prev) => ({
      ...prev,
      [number]: checked,
    }))
  }

  const handleSubmit = () => {
    const allRows = [
      ...firmaPractices.rows,
      ...hourTracking.rows,
      ...learningGoals.rows,
      ...(status === "intern" ? workPlacement.rows : []),
      ...finalSection(status).rows,
    ]
    const allChecked = allRows.every((row) => checkedRows[row.number])

    if (!allChecked) {
      setSubmitted(true)
      toast({
        description: "Please check all boxes before submitting.",
        status: "error",
        duration: 3000,
        isClosable: true,
      })
    } else {
      toast({
        title: "Success",
        description: "Form submitted successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      })
    }
  }

  return (
    <Box>
      <Container maxW="container.2xl">
        <ResponsiveTable
          heading={firmaPractices.heading}
          rows={firmaPractices.rows}
          checkedRows={checkedRows}
          handleCheckboxChange={handleCheckboxChange}
          submitted={submitted}
        />
        <ResponsiveTable
          heading={hourTracking.heading}
          rows={hourTracking.rows}
          checkedRows={checkedRows}
          handleCheckboxChange={handleCheckboxChange}
          submitted={submitted}
        />
        <ResponsiveTable
          heading={learningGoals.heading}
          rows={learningGoals.rows}
          checkedRows={checkedRows}
          handleCheckboxChange={handleCheckboxChange}
          submitted={submitted}
        />
        {status === "intern" && (
          <ResponsiveTable
            heading={workPlacement.heading}
            rows={workPlacement.rows}
            checkedRows={checkedRows}
            handleCheckboxChange={handleCheckboxChange}
            submitted={submitted}
          />
        )}
        <ResponsiveTable
          heading={finalSection(status).heading}
          rows={finalSection(status).rows}
          checkedRows={checkedRows}
          handleCheckboxChange={handleCheckboxChange}
          submitted={submitted}
        />
        <Center mt={4}>
          <Button colorScheme="firma.main" onClick={handleSubmit} m="50px">
            Submit
          </Button>
        </Center>
      </Container>
    </Box>
  )
}

export default PlaybookTerms
