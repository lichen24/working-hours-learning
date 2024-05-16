import { Flex } from "@chakra-ui/react"
import { createRootRoute, Link, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"

export const Route = createRootRoute({
  component: () => (
    <>
      <Flex gap={6} px={4}>
        <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>{" "}
        <Link to="/about" className="[&.active]:font-bold">
          About
        </Link>
      </Flex>
      <hr />
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
})
