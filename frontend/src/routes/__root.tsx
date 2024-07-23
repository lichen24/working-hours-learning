import { Flex, Heading } from "@chakra-ui/react"
import { Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import { Footer } from "../components/footer"
import { Navbar } from "../components/navbar/navbar"
import { PageContainer } from "../components/page-container"
import { AuthContext } from "../contexts/auth"

interface RouteContext {
  auth: AuthContext
}

export const Route = createRootRouteWithContext<RouteContext>()({
  notFoundComponent: () => (
    <PageContainer>
      <Flex h={"80vh"} align={"center"}>
        <Heading>Page Not Found :(</Heading>
      </Flex>
    </PageContainer>
  ),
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
