import { useState, forwardRef, useImperativeHandle } from "react"
import { sendProjectApplication } from "../../../services/api-services-post"

import {
  Flex,
  FormControl,
  FormLabel,
  Select,
  Text,
  Textarea,
  useColorModeValue,
  Alert,
  AlertIcon,
  Box,
} from "@chakra-ui/react"

interface ApplyPositionFormProps {
  openPositions: { id: string; role: string }[]
}

export const ApplyPositionForm = forwardRef(
  (props: ApplyPositionFormProps, ref) => {
    const { openPositions } = props
    const [positionId, setPositionId] = useState<string>("")
    const [applicationText, setApplication] = useState<string>("")
    const [priority, setPriority] = useState<string>("")
    const [errorMessage, setErrorMessage] = useState<string>("")
    const [successMessage, setSuccessMessage] = useState<string>("")

    // Exposes the submitForm function to parent component via ref
    useImperativeHandle(ref, () => ({
      submitForm: () => handleFormSubmit(),
    }))

    // Handles form submission
    const handleFormSubmit = async () => {
      if (!positionId || !applicationText) {
        alert("Please fill in all required fields.")
        return
      }

      // Finds the selected position in the list of open positions
      const position = openPositions.find((pos) => pos.id === positionId)
      if (!position) {
        setErrorMessage("Position not found.")

        return
      }

      // Prepares application data for API call
      const data = {
        openPositionId: positionId,
        body: applicationText,
        role: position.role,
        priority: priority === "high" ? 2 : priority === "medium" ? 1 : 0,
      }

      try {
        await sendProjectApplication(data) // Attempts to submit application via API
        setSuccessMessage("Application submitted successfully!") // Sets success message if successful

        setErrorMessage("")
      } catch (error: any) {
        setSuccessMessage("") // Clears success message on error

        setErrorMessage(error.message) // Sets error message based on API response
      }
    }

    return (
      <form style={{ font: "Poppins" }} onSubmit={(e) => e.preventDefault()}>
        <Flex direction="column" lineHeight="1.5" w="100%">
          {(errorMessage || successMessage) && (
            <Box mb={4}>
              <Alert status={errorMessage ? "error" : "success"}>
                <AlertIcon />
                {errorMessage || successMessage}
              </Alert>
            </Box>
          )}
          <FormControl height={"91px"}>
            <FormLabel htmlFor="position">
              Select position <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="position"
              value={positionId}
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setPositionId(e.target.value)}
            >
              <option value="">Select a position</option>
              {openPositions.map((pos) => (
                <option key={pos.id} value={pos.id}>
                  {pos.role}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl height={"130px"}>
            <FormLabel htmlFor="application">
              Write your application <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Textarea
              id="application"
              value={applicationText}
              style={{ borderRadius: "20px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setApplication(e.target.value)}
              placeholder="Write your application"
            />
          </FormControl>

          <FormControl height={"130px"}>
            <FormLabel htmlFor="priority">
              Select priority <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="priority"
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">Select a priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
            <Text
              sx={{ fontSize: "xs", fontStyle: "italic" }}
              color={useColorModeValue("gray.600", "gray.400")}
            >
              Wish priority is only available when you have been assigned to a
              course/internship. Profile updates enhance your application
              chances.
            </Text>
          </FormControl>
        </Flex>
      </form>
    )
  }
)
