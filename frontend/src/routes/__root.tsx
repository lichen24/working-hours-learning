import { Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import { Footer } from "../components/footer"
import { Navbar } from "../components/navbar/navbar"
import { NotFound } from "../components/not-found"
import { AuthContext } from "../contexts/auth"

interface RouteContext {
  auth: AuthContext
}
{
  /* TODO: Fix this, this is just for development. */
}
const RootComponent = () => {
  const pathname = window.location.pathname
  const adminRoute = pathname.startsWith("/admin")

  if (adminRoute) {
    return (
      <>
        <Outlet />
        {/* TODO: Remove this before deployment */}
        <TanStackRouterDevtools />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      {/* TODO: Remove this before deployment */}
      <TanStackRouterDevtools />
    </>
  )
}

export const Route = createRootRouteWithContext<RouteContext>()({
  notFoundComponent: NotFound,
  component: RootComponent,
})
