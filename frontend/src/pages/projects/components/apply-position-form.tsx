import React, { useState, forwardRef, useImperativeHandle } from "react"
import axios from "axios" // Import axios
import {
  Button,
  Flex,
  FormControl,
  FormLabel,
  Select,
  Text,
  Textarea,
  useColorModeValue,
} from "@chakra-ui/react"

interface ApplyPositionFormProps {
  onSubmitMessage: (message: string) => void
}
export const ApplyPositionForm = forwardRef<unknown, ApplyPositionFormProps>(
  ({ onSubmitMessage }, ref) => {
    const [position, setPosition] = useState<string>("")
    const [application, setApplication] = useState<string>("")
    const [priority, setPriority] = useState<string>("")
    const [submitMessage, setSubmitMessage] = useState<string>("")

    const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
      if (event) event.preventDefault()
      /*await new Promise((resolve) => setTimeout(resolve, 0))
      const message = "Form submitted successfully!"
      setSubmitMessage(message)
      onSubmitMessage(message)*/ // send message outside

      try {
        // Call API with position, application, priority data
        const response = await axios.post(
          "http://localhost:3001/api/v1/application",
          {
            position,
            application,
            priority,
          }
        )

        // Handling responses from API
        const message = response.data.message || "Form submitted successfully!"
        setSubmitMessage(message)
        onSubmitMessage(message) // Send message out
      } catch (error) {
        setSubmitMessage("Failed to submit application")
        onSubmitMessage("Failed to submit application")
      }
    }

    useImperativeHandle(ref, () => ({
      submitForm() {
        handleSubmit()
      },
    }))

    return (
      <form style={{ font: "Poppins" }} onSubmit={handleSubmit}>
        <Flex direction="column" lineHeight="1.5">
          <FormControl height={"91px"}>
            <FormLabel htmlFor="position">
              Select position <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="position"
              value={position}
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setPosition(e.target.value)}
            >
              <option value="">Select a position</option>
              <option value="position1">Backend Developer</option>
              <option value="position2">UI/UX Designer</option>
              <option value="position3">Frontend Developer</option>
              <option value="position4">Project Manager</option>
            </Select>
          </FormControl>

          <FormControl height={"130px"}>
            <FormLabel htmlFor="application">
              Write your application <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Textarea
              id="application"
              value={application}
              style={{ borderRadius: "20px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setApplication(e.target.value)}
              placeholder="Write your application"
            />
          </FormControl>

          <FormControl height={"130px"}>
            <FormLabel htmlFor="priority">
              Select wish priority <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="priority"
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">Select a priority</option>
              <option value="high">High</option>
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
