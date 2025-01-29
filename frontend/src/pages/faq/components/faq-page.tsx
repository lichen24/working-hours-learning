import {
    Box,
    Heading,
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
  } from "@chakra-ui/react";
  
  const faqs = [
    { question: "Where can I find my project details?", answer: "You can find your project details on the dashboard under the 'Projects' section." },
    { question: "How can I fill my working hours?", answer: "To fill your working hours, navigate to the 'Working Hour App' and log your hours daily." },
    { question: "How do I fill my playbook?", answer: "The playbook can be filled through the 'Playbook' section on the platform." },
    { question: "Where can I find my project details?", answer: "You can find your project details on the dashboard under the 'Projects' section." },
    { question: "How can I fill my working hours?", answer: "To fill your working hours, navigate to the 'Working Hour App' and log your hours daily." },
    { question: "How do I fill my playbook?", answer: "The playbook can be filled through the 'Playbook' section on the platform." },
  ];
  
  export const FAQs = () => {
    return (
      <Box w="100%" mx="auto" py={10} px={4}>
        <Heading as="h1" size="lg" mb={6} color="#2B2E48">
          FAQs
        </Heading>
  
        <Accordion allowToggle>
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              border="none"
              mb="4"
              bg="#F8F9FA"
              borderRadius="md"
              boxShadow="sm"
            >
              <h2>
                <AccordionButton
                  _expanded={{ bg: "gray.100" }}
                  px={6}
                  py={4}
                  borderRadius="md"
                >
                  <Box
                    flex="1"
                    textAlign="left"
                    fontWeight="500"
                    fontSize="18px"
                    color="#2B2E48"
                  >
                    {faq.question}
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h2>
              <AccordionPanel pb={4} px={6} color="#8385A4" fontSize="16px">
                {faq.answer}
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Box>
    );
  };
  