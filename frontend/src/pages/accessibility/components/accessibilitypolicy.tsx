import { Box, Text } from "@chakra-ui/react"

type Section = {
  title: string
  content: string[]
}

const sections: Section[] = [
  {
    title: "Accessibility statement of theFIRMA’s Project Gate 2.0",
    content: [
      "This accessibility statement was created on 07.08.2025.",
      "theFIRMA is committed to improving the accessibility of digital services. The implementation of the website has considered usability and functionalities for meeting the requirements set by the EU Web Accessibility Directive and WCAG (Web Content Accessibility Guidelines) at levels A and AA. We take the accessibility of the site into account in the daily content production and further development of the site.",
      "The website will be extensively tested with various accessibility tools using automation and manual expert assessment.",
    ],
  },
  {
    title: "Non-accessible content",
    content: [
      "Non-accessible content will be listed after accessibility testing.",
    ],
  },
  {
    title: "Did you notice an accessibility problem in our digital service?",
    content: [
      "Tell us about it and we’ll do our best to correct the deficiency. You can contact us by email at marika.saisa@turkuamk.fi or roope.lehtinen@turkuamk.fi.",
      "Please note that the website is still under development and accessibility is being improved.",
    ],
  },
  {
    title: "Supervising authority",
    content: [
      "If you notice any accessibility problems on the site, please first give feedback to us, the site administrator. You can contact us by email at marika.saisa@turkuamk.fi. It may take up to 14 days to respond.",
      "If you are not satisfied with the response you receive, or if you do not receive a response at all within two weeks, you can report the matter to the Finnish Transport and Communications Agency Traficom. The Finnish Transport and Communications Agency Traficom’s page explains exactly how to report the matter and how it will be handled.",
    ],
  },
  {
    title: "Contact information to the supervising authority",
    content: [
      "Finnish Transport and Communications Agency Traficom",
      "Digital Accessibility Supervision Unit",
      "www.webaccessibility.fi",
      "saavutettavuus@traficom.fi",
      "telephone switchboard 029 534 5000",
    ],
  },
]

export const AccessibilityPolicy = () => {
  return (
    <Box borderRadius="md" flexShrink={0}>
      {sections.map((section) => (
        <Box
          key={section.title}
          p={4}
          borderTop="1px solid #E9ECEF"
          flexWrap="wrap"
        >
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
          {section.content.map((paragraph) => (
            <Text
              key={paragraph}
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
