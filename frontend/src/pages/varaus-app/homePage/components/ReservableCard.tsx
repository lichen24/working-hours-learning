import { Button, Card, CardBody, Image, Text, VStack } from "@chakra-ui/react"

import computerImage from "@/assets/computer.png"
import meetingspaceImage from "@/assets/groupmeet.png"
import itemImage from "@/assets/item.png"
import { Reservable } from "@/types/varaus-app/responses"

interface Props {
  reservable: Reservable
  onClick: (id: string) => void
}

const ReservableCard = ({ reservable, onClick }: Props) => {
  let image = computerImage

  if (reservable.type === "Item") {
    image = itemImage
  } else if (reservable.type === "MeetingSpace") {
    image = meetingspaceImage
  }

  return (
    <Card
      as="li"
      variant="outline"
      width="72"
      bgGradient="linear(to-b, transparent, shade.100)"
    >
      <CardBody>
        <VStack spacing="4">
          <Image
            src={image}
            alt=""
            width="140px"
            height="140px"
            marginBottom={{ lg: "2.5" }}
          />
          <VStack>
            <Text fontSize={{ base: "lg", lg: "xl" }} fontWeight="semibold">
              {reservable.name}
            </Text>
            {!reservable.isEnabled && <Text color="red.500">Not in use</Text>}
          </VStack>
          <Button
            variant="outline"
            width="full"
            height={{ base: "10", lg: "12" }}
            onClick={() => onClick(reservable.id)}
            isDisabled={!reservable.isEnabled}
          >
            Reserve
          </Button>
        </VStack>
      </CardBody>
    </Card>
  )
}

export default ReservableCard
