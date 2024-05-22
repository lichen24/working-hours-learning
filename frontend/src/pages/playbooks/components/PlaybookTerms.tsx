// src/playbooks/components/PlaybookTerms.tsx
import React from "react"
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Checkbox,
  TableContainer,
  Heading,
  Center,
  Button,
} from "@chakra-ui/react"

interface PlaybookTermsProps {
  status: string
}

const PlaybookTerms: React.FC<PlaybookTermsProps> = ({ status }) => {
  return (
    <Box>
      <Box paddingTop="20px" mb={6}>
        <Heading as="h2" size="md" color="firma.shade" mb={4}>
          1. FIRMA PRACTICES
        </Heading>
        <TableContainer
          overflow="hidden"
          borderRadius="md"
          border="1px"
          borderColor="gray.300"
        >
          <Table colorScheme="gray">
            <Thead>
              <Tr>
                <Th>Number</Th>
                <Th>Description</Th>
                <Th>Agree</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr>
                <Td>1.1</Td>
                <Td>I have been oriented to the FIRMA’s policies</Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>1.2</Td>
                <Td>I have read through the FIRMA’s ItsLearning</Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>1.3</Td>
                <Td>
                  I have read through the FIRMA’s Ethical Principles and agree
                  to follow it
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>1.4</Td>
                <Td>
                  I have been added to the FIRMA’s Outlook mailing list. (If
                  not, I have informed the Student CEO/VCEO of this.)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>1.5</Td>
                <Td>
                  I know who are the FIRMA’s current Student CEO and VCEO (see
                  ItsLearning)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>1.5</Td>
                <Td>
                  I know I am supposed to email the FIRMA's management (see
                  Contact Information in ItsLearning) or post in Sysadmin
                  Help-channel <br />
                  in the FIRMA Official Teams if I have any technical issues
                  regarding my work in the FIRMA
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>1.7</Td>
                <Td>
                  I have read the information security policy of TUAS and I know
                  I need to follow it (see Messi)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>1.8</Td>
                <Td>
                  I know my own tasks/project in the FIRMA and who is my project
                  manager (for each project)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
            </Tbody>
          </Table>
        </TableContainer>
      </Box>

      <Box paddingTop="40px">
        <Heading as="h2" size="md" color="firma.shade" mb={4}>
          2. HOUR TRACKING, ASSESSMENT AND CREDITS
        </Heading>
        <TableContainer
          overflow="hidden"
          borderRadius="md"
          border="1px"
          borderColor="gray.300"
        >
          <Table colorScheme="gray">
            <Thead>
              <Tr>
                <Th>Number</Th>
                <Th>Description</Th>
                <Th>Agree</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr>
                <Td>2.1</Td>
                <Td>
                  I know I am required to fill the hour tracking Excel daily
                  (found in ItsLearning)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>2.2</Td>
                <Td>
                  I know I need to submit my hours weekly to ItsLearning (each
                  week’s deadline is always the following Monday at 23:59)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>2.3</Td>
                <Td>
                  I know that be failing to submit my hours to ItsLearning in
                  time, those hours will be lost. <br /> (Hours will not be
                  accepted after the deadline, so remember to submit them in
                  time!)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>2.4</Td>
                <Td>
                  I know what I need to fill in the Excel (see example in
                  ItsLearning!)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>2.5</Td>
                <Td>
                  I know I am not allowed to mark personal or other schoolwork
                  as my theFIRMA project hours
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>2.6</Td>
                <Td>
                  I know I need to fill the self and peer assessment forms every
                  time:
                  <br />
                  - a project ends
                  <br />
                  - I leave a project
                  <br />
                  - someone else leaves your project (peer review only)
                  <br />- a semester (spring, summer, autumn) ends. Even if the
                  project is still ongoing!
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
            </Tbody>
          </Table>
        </TableContainer>
      </Box>

      <Box paddingTop="40px">
        <Heading as="h2" size="md" color="firma.shade" mb={4}>
          3. LEARNING GOALS AND PROJECT WORK
        </Heading>
        <TableContainer
          overflow="hidden"
          borderRadius="md"
          border="1px"
          borderColor="gray.300"
        >
          <Table colorScheme="gray">
            <Thead>
              <Tr>
                <Th>Number</Th>
                <Th>Description</Th>
                <Th>Agree</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr>
                <Td>3.1</Td>
                <Td>
                  I have read the instructions for learning goals in ItsLearning
                  and I know how the learning goals are set in each project
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.2</Td>
                <Td>
                  I know that I need to set the learning goals for all
                  tasks/projects I do in theFIRMA and it is my responsibility to
                  achieve those goals
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.3</Td>
                <Td>
                  I know that I need to communicate my status to my project
                  manager regularly
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.4</Td>
                <Td>
                  I know how to respond to calendar invitations, and I know I am
                  required to do so!
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.5</Td>
                <Td>
                  I know that I need to attend agreed meetings or inform in
                  advance if I cannot make it
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.6</Td>
                <Td>
                  I know that I need to ask for help if I have a problem I
                  cannot solve, and I should not just sit and wait with my
                  problems for days/weeks
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.7</Td>
                <Td>
                  I know that if I am running out of tasks, I need to contact my
                  project manager and/or student CEO/VCEO and/or course teachers{" "}
                  <br /> immediately and ask for more tasks/projects
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.8</Td>
                <Td>
                  I know that I need to be active and take initiative to get
                  more tasks/projects
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>3.9</Td>
                <Td>
                  I know that if I am leaving a project, I need to:
                  <br />
                  - inform my project manager and/or team in advance
                  <br />- provide my project manager and/or team with all the
                  materials and/or information related to the project
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
            </Tbody>
          </Table>
        </TableContainer>
      </Box>

      {status === "intern" && (
        <Box paddingTop="40px">
          <Heading as="h2" size="md" color="firma.shade" mb={4}>
            4. WORK PLACEMENT AT THE FIRMA (FOR INTERNS ONLY)
          </Heading>
          <TableContainer
            overflow="hidden"
            borderRadius="md"
            border="1px"
            borderColor="gray.300"
          >
            <Table colorScheme="gray">
              <Thead>
                <Tr>
                  <Th>Number</Th>
                  <Th>Description</Th>
                  <Th>Agree</Th>
                </Tr>
              </Thead>
              <Tbody>
                <Tr>
                  <Td>4.1</Td>
                  <Td>
                    I know that I need to work in theFIRMA projects a minimum of
                    20 hours per week or my internship is cancelled <br /> (The
                    20 hours is subject to change IF agreed otherwise with the
                    Student CEO in advance)
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
                <Tr>
                  <Td>4.2</Td>
                  <Td>
                    I know that there are two options to choose from when
                    signing up for an internship agreement:
                    <br />
                    - I work 20 hours per week, completing my internship in 14
                    weeks
                    <br />
                    - I work 37.25 hours per week, completelying my internship
                    in 7 weeks
                    <br />- If neither applies and you have a valid reason for a
                    more custom hourly quota, I will contact the CEO to discuss
                    it
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
                <Tr>
                  <Td>4.3</Td>
                  <Td>
                    I know that I need to inform my project manager and student
                    CEO about all absences in advance (e.g. travelling,
                    holidays)
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
                <Tr>
                  <Td>4.4</Td>
                  <Td>
                    I know that if I get sick and cannot work in projects
                    temporarily, I need to inform my project manager and Student
                    CEO immediately
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
                <Tr>
                  <Td>4.5</Td>
                  <Td>
                    I'm aware that if any sudden changes come up that will
                    affect my working hours, I need to contact theFIRMA
                    management <br />
                    immediately about it and make a new working hour plan
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
                <Tr>
                  <Td>4.6</Td>
                  <Td>
                    I know that I can have 5 sick days by my own admission and
                    any more than that needs to be discussed with Marika
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
                <Tr>
                  <Td>4.7</Td>
                  <Td>
                    I know that if a new project/task is not available at the
                    moment, I can also study given tutorials, or I can suggest
                    some technologies to study.
                    <br /> In these cases:
                    <br />
                    - the tutorial has to be approved by the Student CEO/VCEO
                    first
                    <br />
                    - the outcome will be demonstrated to the Student CEO/VCEO
                    <br />- I need to fill the self-assessment form
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
                <Tr>
                  <Td>4.8</Td>
                  <Td>
                    I know that before I can receive my work placement
                    certificate, I will need to do the following:
                    <br />
                    - return a signed copy of my work placement contract to
                    theFIRMA’s ItsLearning
                    <br />
                    - have all of my working hours submitted to theFIRMA’s
                    ItsLearning (total of 270h)
                    <br />- have all the self and peer-assessment forms filled
                  </Td>
                  <Td>
                    <Checkbox />
                  </Td>
                </Tr>
              </Tbody>
            </Table>
          </TableContainer>
        </Box>
      )}

      <Box paddingTop="40px">
        <Heading as="h2" size="md" color="firma.shade" mb={4}>
          {status === "intern" ? "5. FINALLY" : "4. FINALLY"}
        </Heading>
        <TableContainer
          overflow="hidden"
          borderRadius="md"
          border="1px"
          borderColor="gray.300"
        >
          <Table colorScheme="gray">
            <Thead>
              <Tr>
                <Th>Number</Th>
                <Th>Description</Th>
                <Th>Agree</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr>
                <Td>{status === "intern" ? "5.1" : "4.1"}</Td>
                <Td>
                  I know I need to check every single box in this document
                  (except for part 4 IF it's not applicable to me)
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>{status === "intern" ? "5.2" : "4.2"}</Td>
                <Td>
                  I know that not following this playbook will lead to a
                  termination of my internship/project work in theFIRMA
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
              <Tr>
                <Td>{status === "intern" ? "5.3" : "4.3"}</Td>
                <Td>
                  I have read and understood this playbook and I agree to follow
                  it!
                </Td>
                <Td>
                  <Checkbox />
                </Td>
              </Tr>
            </Tbody>
          </Table>
        </TableContainer>
      </Box>

      <Center mt={6} paddingTop={"30px"}>
        <Button colorScheme="firma.main">Submit</Button>
      </Center>
    </Box>
  )
}

export default PlaybookTerms
