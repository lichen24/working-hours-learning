import { Heading } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { Link } from "@tanstack/react-router"
import { Route } from "../../routes/profile.$profileId"
import { useEffect } from "react"

export default function Profile() {
  const profile = Route.useLoaderData()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <PageContainer>
      Debug:{" "}
      <Link to="/profile/$profileId" params={{ profileId: "2" }}>
        Profile 2
      </Link>
      <Link to="/profile/$profileId" params={{ profileId: "3" }}>
        Profile 3
      </Link>
      <Heading>{profile.name}'s Profile</Heading>
    </PageContainer>
  )
}
