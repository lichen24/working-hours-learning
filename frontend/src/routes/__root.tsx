import { Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"

import { Navbar } from "../components/navbar/navbar"
import { Footer } from "../components/footer"
import { AuthContext } from "../contexts/auth"
import { NotFound } from "../components/not-found"
interface RouteContext {
  auth: AuthContext
}

export const Route = createRootRouteWithContext<RouteContext>()({
  notFoundComponent: NotFound,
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
