import { Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import { Footer } from "../components/footer"
import { Navbar } from "../components/navbar/navbar"
import { NotFound } from "../components/not-found"
import { AuthContext } from "../contexts/auth"

interface RouteContext {
  auth: AuthContext
}

export const Route = createRootRouteWithContext<RouteContext>()({
  notFoundComponent: NotFound,
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
})
