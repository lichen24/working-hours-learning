import { Flex, FormControl, FormLabel, Textarea } from "@chakra-ui/react"
import { useState } from "react"

export const AnythingElseBox = () => {
  const [anythingElse, setAnythingElse] = useState("")

  return (
    <form style={{ font: "Poppins" }} onSubmit={(e) => e.preventDefault()}>
      <Flex direction="column" lineHeight="1.5" w="100%">
        <FormControl>
          <FormLabel htmlFor="anythingElse">
            3. Anything else? Free word!
          </FormLabel>

          <Textarea
            id="anythingElse"
            value={anythingElse}
            style={{
              width: "100%",
              height: "130px",
              textAlign: "left",
              paddingTop: "20px",
              borderRadius: "20px",
              backgroundColor: "#F8F9FA",
            }}
            onChange={(e) => setAnythingElse(e.target.value)}
            placeholder="Write your answer here..."
          />
        </FormControl>
      </Flex>
    </form>
  )
}
