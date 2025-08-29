import { Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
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
      {import.meta.env.MODE === "development" && <TanStackRouterDevtools />}
    </>
  ),
})
