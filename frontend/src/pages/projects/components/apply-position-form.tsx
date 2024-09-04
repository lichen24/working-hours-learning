import React, { useState } from "react"
import {
  //Button,
  Flex,
  FormControl,
  FormLabel,
  Select,
  Text,
  Textarea,
  useColorModeValue,
} from "@chakra-ui/react"

export const ApplyPositionForm = () => {
  const [position, setPosition] = useState("")
  const [application, setApplication] = useState("")
  const [priority, setPriority] = useState("")

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Handle form submission here
    console.log("Position:", position)
    console.log("Application:", application)
    console.log("Priority:", priority)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Flex direction="column" lineHeight="1.5">
        <FormControl>
          <FormLabel htmlFor="position">
            Select position <span style={{ color: "red" }}>*</span>
          </FormLabel>
          <Select
            id="position"
            value={position}
            style={{ borderRadius: "50px", backgroundColor: "rgb" }}
            onChange={(e) => setPosition(e.target.value)}
          >
            <option value="">Select a position</option>
            <option value="position1">Position 1</option>
            <option value="position2">Position 2</option>
          </Select>
        </FormControl>
        <FormControl>
          <FormLabel htmlFor="application">
            Write your application <span style={{ color: "red" }}>*</span>
          </FormLabel>
          <Textarea
            id="application"
            value={application}
            style={{ borderRadius: "20px" }}
            onChange={(e) => setApplication(e.target.value)}
            aria-placeholder="Write your application"
          />
        </FormControl>
        <FormControl>
          <FormLabel htmlFor="priority">
            Select wish priority <span style={{ color: "red" }}>*</span>
          </FormLabel>
          <Select
            id="priority"
            style={{ borderRadius: "50px" }}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="">Select a priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </Select>
          <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
            Wish priority is only available when you have been assigned to a
            course/internship. Profile updates enhance your application chances.
          </Text>
        </FormControl>
        {/*<Flex justifyContent="flex-end" gap={2}>
          <Button type="submit" variant={"solid"} className="btn btn-secondary">
            Submit
          </Button>
          <Button variant="outline">Cancel</Button>
        </Flex>*/}
      </Flex>
    </form>
  )
}
