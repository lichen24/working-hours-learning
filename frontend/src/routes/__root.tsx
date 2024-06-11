import { createRootRoute, Outlet, redirect } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import { Flex, Heading } from "@chakra-ui/react"

import { Navbar } from "../components/navbar/Navbar"
import { Footer } from "../components/Footer"
import { PageContainer } from "../components/PageContainer"
import { isAuthenticated } from "../utils/auth"

export const Route = createRootRoute({
  notFoundComponent: () => (
    <PageContainer>
      <Flex h={"80vh"} align={"center"}>
        <Heading>Page Not Found :(</Heading>
      </Flex>
    </PageContainer>
  ),
  beforeLoad: async () => {
    if (!isAuthenticated()) {
      console.log("User is not authenticated")
      throw redirect({ to: "/login" })
    }
  },
  component: () => (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      {/* TODO: Remove this before deployment */}
      <TanStackRouterDevtools />
    </>
  ),
})
