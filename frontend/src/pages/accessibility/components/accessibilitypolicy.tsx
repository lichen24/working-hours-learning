import {Box, Text} from "@chakra-ui/react"

type Section = {
    title: string;
    content: string;
  };
  
  const sections: Section[] = [
    {
      title: "WHAT IS MEANT BY LOREM IPSUM IN WEBSITE?",
      content:
        "The word Lorem Ipsum is derived from the Latin word which means “pain itself.” It is a kind of a text filler tool that is used by the webmaster on the website. Basically, this tool is used to create dummy content on the website when it’s new.",
    },
    {
      title: "WHY LOREM IPSUM IS USED?",
      content:
        "It helps the designer plan where the content will sit. It helps in creating drafts of the content on the pages of the website. It originates from the Latin text but is seen as gibberish. Sometimes, the reader gets distracted while creating or working on the website. That’s why this language is important. This tool makes the work easier for the webmaster.",
    },
    {
      title: "HOW LOREM IPSUM CAN BE USED?",
      content:
        "When using Lorem Ipsum for creating dummy content for your newly created website, you can select the text formats you want from the tool. Like, words, sentences, or paragraphs. Then, you can select whether you want HTML markup in your dummy content or not. Then, you can choose the number of words and paragraphs for your dummy content and execute the plan accordingly. You can use this tool at incrementors.com for free.",
    },
    {
      title: "HOW CAN I USE LOREM IPSUM TOOL FOR MY WEBSITE?",
      content:
        "You can click on the ‘item to generate’ column and select the format you want content in. Below that, you can select if you want an HTML tag in your content or not. After that, you can choose how many paragraphs you want in the ‘how many items to generate’ column. Then, you can choose the minimum and maximum words you want per sentence. Later, you can select the minimum and maximum sentences you want per paragraph. Finally, click on the button ‘generate’. Taddaala! You got your Lorem Ipsum content for your website.",
    },
  ];

export const AccessibilityPolicy = () => {
return(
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
            <Text
              color="#2B2E48"
              fontSize="md"
              fontWeight="400"
              lineHeight="1.6"
            >
              {section.content}
            </Text>
          </Box>
        ))}
    </Box>
)
}