import { Heading } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { Link } from "@tanstack/react-router"

export default function Profile() {
  return (
    <PageContainer>
      Debug:{" "}
      <Link to="/profile/$profileId" params={{ profileId: "2" }}>
        Profile 2
      </Link>
      <Link to="/profile/$profileId" params={{ profileId: "3" }}>
        Profile 3
      </Link>
      <Heading>My Profile</Heading>
    </PageContainer>
  )
}
