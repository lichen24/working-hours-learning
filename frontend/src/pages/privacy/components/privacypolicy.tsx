import { Box, Text } from "@chakra-ui/react"

type Section = {
  title: string
  content: string[]
}

const sections: Section[] = [
  {
    title: "Privacy notice: theFIRMA’s Project Gate 2.0",
    content: [
      "This is a privacy notice, which is based on articles 13 and 14 of the EU’s General Data Protection Regulation. This notice applies to the Project Gate 2.0 web application and its users’ information, which are collected and processed.",
    ],
  },
  {
    title: "Data Controller ",
    content: [
      "Turku University of Applied Sciences Ltd",
      "Joukahaisenkatu 3",
      "20520 Turku, Finland",
      "Telephone exchange +358 (0) 2 263 350",
      "kirjaamo@turkuamk.fi",
    ],
  },
  {
    title: "Person in charge and contact persons",
    content: ["Marika Säisä", "marika.saisa@turkuamk.fi"],
  },
  {
    title: "Contact information of the Data Protection Officer",
    content: [
      "Harri Kilpiö, Data Protection Officer (Turku UAS), tel. +358 50 598 5830",
      "Please contact in all data protection related matters: tietosuoja@turkuamk.fi",
      "The messages sent to this address are processed by the Data Protection Officer (DPO) and a data protection specialist working with them and as their substitute.",
    ],
  },
  {
    title: "Legal basis for processing personal data",
    content: [
      "The legal basis for the processing of personal data is the consent of the data subject and compliance with legal obligations.",
      "You directly provide Project Gate with most of the data we collect. We collect data and process data for example when you register, login, edit your profile information or apply to projects. ",
    ],
  },
  {
    title: "Processed categories and storage times of personal data",
    content: [
      "Data that is collected by a user when registering: Name, student ID, email address, study information.",
      "The data is stored for the time required for these purposes and it is not used for other purposes.",
    ],
  },
  {
    title: "Receivers or receiver groups of personal data",
    content: [
      "The personal data is received by staff of theFIRMA. Names on projects can be seen by other registered users.",
    ],
  },
  {
    title:
      "Essential information regarding transfer of data to third countries (outside the EU or EEA countries)",
    content: ["The data is not transferred to third countries."],
  },
  {
    title: "Principles of data protection",
    content: [
      "The data is accessed only by people whose tasks require access to the data. Access to the service is limited with user IDs and user rights.",
    ],
  },
  {
    title: "Data subjects’ rights",
    content: [
      "According to the General Data Protection Regulation, the data subject has the right:",
      "- to receive information on the processing of their personal data, unless otherwise regulated by the law",
      "- to request for access to their personal data and rectification regarding incorrect or insufficient information",
      "- to erase their data (not applied, if the basis for processing is compliance with a legal obligation or performance of a task carried out in the public interest)",
      "- to restrict the processing of their data",
      "-	to object to the processing of their data, if the basis for processing is general or legitimate interest",
      "- to request the transfer of data they have submitted themselves from one controller to another, if the basis for processing is consent or agreement",
      "- withdraw the consent they have given",
      "- notification obligation of the controller on the rectification/erasure/restricting of processing of personal data",
      "- not to be subject to automated decision-making (the data subject may allow automated decision-making by their consent)",
      "Data subjects may exercise their rights by contacting the contact person mentioned in the privacy notice or the Data Protection Officer. More information on data subjects’ rights is provided by the contact person and/or Data Protection Officer.",
      "If processing the data does not require identifying the data subject without additional information or the controller cannot recognize the data subject, the right to inspection, rectification, data erasure, restriction of processing, obligation to report and transmittal is not applied.",
      "You have the right to file a complaint with the Data Protection Ombudsman’s office, if you consider that valid data protection legislation has been breached in processing your personal data. The contact details of the DPO can be found in the beginning of the privacy notice. All requests are processed on a case-by-case basis.",
    ],
  },
]

export const PrivacyPolicy = () => {
  return (
    <Box borderRadius="md" flexShrink={0}>
      {sections.map((section, index) => (
        <Box key={index} p={4} borderTop="1px solid #E9ECEF" flexWrap="wrap">
          <Text
            color="#8385A4"
            fontSize="md"
            fontWeight="500"
            lineHeight="normal"
            textTransform="uppercase"
            mb={4}
          >
            {section.title}
          </Text>
          {section.content.map((paragraph, i) => (
            <Text
              key={i}
              color="#2B2E48"
              fontSize="md"
              fontWeight="400"
              lineHeight="1.6"
              pb="3"
            >
              {paragraph}
            </Text>
          ))}
        </Box>
      ))}
    </Box>
  )
}
