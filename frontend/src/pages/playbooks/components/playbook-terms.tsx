import { toastBaseConfig } from "@/config/toast"
import { Box, Button, Center, Container, useToast } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import {
  finalSection,
  firmaPractices,
  hourTracking,
  learningGoals,
  workPlacement,
} from "./playbook-data"
import { ResponsiveTable } from "./responsive-table"

interface Props {
  status: string
}

export const PlaybookTerms = ({ status }: Props) => {
  const [checkedRows, setCheckedRows] = useState<{ [key: string]: boolean }>({})
  const [submitted, setSubmitted] = useState(false)
  const toast = useToast()

  // DEBUG CHECK ALL - REMOVE IN PRODUCTION
  const [keySequence, setKeySequence] = useState<string[]>([])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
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
  // ---  DEBUG CHECK ALL ENDS HERE ---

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
        ...toastBaseConfig.error,
        title: "Incomplete form",
        description: "Please fill out all fields before submitting",
      })
      return
    }

    toast({
      ...toastBaseConfig.success,
      title: "Form submitted",
      description: "The form was submitted successfully",
    })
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

        {status.toLowerCase() === "intern" && (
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
