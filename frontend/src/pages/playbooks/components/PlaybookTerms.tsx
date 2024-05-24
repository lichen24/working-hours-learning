import React, { useState } from "react"
import { Box, Center, Button, Container, useToast } from "@chakra-ui/react"
import ResponsiveTable from "./Table"

interface PlaybookTermsProps {
  status: string
}

const PlaybookTerms: React.FC<PlaybookTermsProps> = ({ status }) => {
  const [checkedRows, setCheckedRows] = useState<{ [key: string]: boolean }>({})
  const [submitted, setSubmitted] = useState(false)
  const toast = useToast()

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
      ...finalSection.rows,
    ]
    const allChecked = allRows.every((row) => checkedRows[row.number])

    if (!allChecked) {
      setSubmitted(true)
      toast({
        title: "Error",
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

  const firmaPractices = {
    heading: "1. FIRMA PRACTICES",
    rows: [
      {
        number: "1.1",
        description: "I have been oriented to the FIRMA’s policies",
        agree: false,
      },
      {
        number: "1.2",
        description: "I have read through the FIRMA’s ItsLearning",
        agree: false,
      },
      {
        number: "1.3",
        description:
          "I have read through the FIRMA’s Ethical Principles and agree to follow it",
        agree: false,
      },
      {
        number: "1.4",
        description:
          "I have been added to the FIRMA’s Outlook mailing list. (If not, I have informed the Student CEO/VCEO of this.)",
        agree: false,
      },
      {
        number: "1.5",
        description:
          "I know who are the FIRMA’s current Student CEO and VCEO (see ItsLearning)",
        agree: false,
      },
      {
        number: "1.6",
        description:
          "I know I am supposed to email the FIRMA's management (see Contact Information in ItsLearning) or post in Sysadmin Help-channel in the FIRMA Official Teams if I have any technical issues regarding my work in the FIRMA",
        agree: false,
      },
      {
        number: "1.7",
        description:
          "I have read the information security policy of TUAS and I know I need to follow it (see Messi)",
        agree: false,
      },
      {
        number: "1.8",
        description:
          "I know my own tasks/project in the FIRMA and who is my project manager (for each project)",
        agree: false,
      },
    ],
  }

  const hourTracking = {
    heading: "2. HOUR TRACKING, ASSESSMENT AND CREDITS",
    rows: [
      {
        number: "2.1",
        description:
          "I know I am required to fill the hour tracking Excel daily (found in ItsLearning)",
        agree: false,
      },
      {
        number: "2.2",
        description:
          "I know I need to submit my hours weekly to ItsLearning (each week’s deadline is always the following Monday at 23:59)",
        agree: false,
      },
      {
        number: "2.3",
        description:
          "I know that be failing to submit my hours to ItsLearning in time, those hours will be lost. (Hours will not be accepted after the deadline, so remember to submit them in time!)",
        agree: false,
      },
      {
        number: "2.4",
        description:
          "I know what I need to fill in the Excel (see example in ItsLearning!)",
        agree: false,
      },
      {
        number: "2.5",
        description:
          "I know I am not allowed to mark personal or other schoolwork as my theFIRMA project hours",
        agree: false,
      },
      {
        number: "2.6",
        description:
          "I know I need to fill the self and peer assessment forms every time:<br/>- a project ends<br/>- I leave a project<br/>- someone else leaves your project (peer review only)<br/>- a semester (spring, summer, autumn) ends. Even if the project is still ongoing!",
        agree: false,
      },
    ],
  }

  const learningGoals = {
    heading: "3. LEARNING GOALS AND PROJECT WORK",
    rows: [
      {
        number: "3.1",
        description:
          "I have read the instructions for learning goals in ItsLearning and I know how the learning goals are set in each project",
        agree: false,
      },
      {
        number: "3.2",
        description:
          "I know that I need to set the learning goals for all tasks/projects I do in theFIRMA and it is my responsibility to achieve those goals",
        agree: false,
      },
      {
        number: "3.3",
        description:
          "I know that I need to communicate my status to my project manager regularly",
        agree: false,
      },
      {
        number: "3.4",
        description:
          "I know how to respond to calendar invitations, and I know I am required to do so!",
        agree: false,
      },
      {
        number: "3.5",
        description:
          "I know that I need to attend agreed meetings or inform in advance if I cannot make it",
        agree: false,
      },
      {
        number: "3.6",
        description:
          "I know that I need to ask for help if I have a problem I cannot solve, and I should not just sit and wait with my problems for days/weeks",
        agree: false,
      },
      {
        number: "3.7",
        description:
          "I know that if I am running out of tasks, I need to contact my project manager and/or student CEO/VCEO and/or course teachers immediately and ask for more tasks/projects",
        agree: false,
      },
      {
        number: "3.8",
        description:
          "I know that I need to be active and take initiative to get more tasks/projects",
        agree: false,
      },
      {
        number: "3.9",
        description:
          "I know that if I am leaving a project, I need to:<br />- inform my project manager and/or team in advance<br />- provide my project manager and/or team with all the materials and/or information related to the project",
        agree: false,
      },
    ],
  }

  const workPlacement = {
    heading: "4. WORK PLACEMENT AT THE FIRMA (FOR INTERNS ONLY)",
    rows: [
      {
        number: "4.1",
        description:
          "I know that I need to work in theFIRMA projects a minimum of 20 hours per week or my internship is cancelled (The 20 hours is subject to change IF agreed otherwise with the Student CEO in advance)",
        agree: false,
      },
      {
        number: "4.2",
        description:
          "I know that there are two options to choose from when signing up for an internship agreement:<br />- I work 20 hours per week, completing my internship in 14 weeks<br />- I work 37.25 hours per week, completing my internship in 7 weeks<br />- If neither applies and you have a valid reason for a more custom hourly quota, I will contact the CEO to discuss it",
        agree: false,
      },
      {
        number: "4.3",
        description:
          "I know that I need to inform my project manager and student CEO about all absences in advance (e.g. travelling, holidays)",
        agree: false,
      },
      {
        number: "4.4",
        description:
          "I know that if I get sick and cannot work in projects temporarily, I need to inform my project manager and Student CEO immediately",
        agree: false,
      },
      {
        number: "4.5",
        description:
          "I'm aware that if any sudden changes come up that will affect my working hours, I need to contact theFIRMA management immediately about it and make a new working hour plan",
        agree: false,
      },
      {
        number: "4.6",
        description:
          "I know that I can have 5 sick days by my own admission and any more than that needs to be discussed with Marika",
        agree: false,
      },
      {
        number: "4.7",
        description:
          "I know that if a new project/task is not available at the moment, I can also study given tutorials, or I can suggest some technologies to study. In these cases:<br />- the tutorial has to be approved by the Student CEO/VCEO first<br />- the outcome will be demonstrated to the Student CEO/VCEO<br />- I need to fill the self-assessment form",
        agree: false,
      },
      {
        number: "4.8",
        description:
          "I know that before I can receive my work placement certificate, I will need to do the following:<br />- return a signed copy of my work placement contract to theFIRMA’s ItsLearning<br />- have all of my working hours submitted to theFIRMA’s ItsLearning (total of 270h)<br />- have all the self and peer-assessment forms filled",
        agree: false,
      },
    ],
  }

  const finalSection = {
    heading: status === "intern" ? "5. FINALLY" : "4. FINALLY",
    rows: [
      {
        number: status === "intern" ? "5.1" : "4.1",
        description:
          "I know I need to check every single box in this document (except for part 4 IF it's not applicable to me)",
        agree: false,
      },
      {
        number: status === "intern" ? "5.2" : "4.2",
        description:
          "I know that not following this playbook will lead to a termination of my internship/project work in theFIRMA",
        agree: false,
      },
      {
        number: status === "intern" ? "5.3" : "4.3",
        description:
          "I have read and understood this playbook and I agree to follow it!",
        agree: false,
      },
    ],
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
          heading={finalSection.heading}
          rows={finalSection.rows}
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
