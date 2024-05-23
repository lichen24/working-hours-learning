import { createRootRoute, Outlet } from "@tanstack/react-router"
import Navbar from "../components/navbar/Navbar"
import Footer from "../components/Footer"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import PageContainer from "../components/PageContainer"

export const Route = createRootRoute({
  notFoundComponent: () => (
    <PageContainer>404 - Page Not Found :(</PageContainer>
  ),
  component: () => (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      {/* Remove this before deployment */}
      <TanStackRouterDevtools />
    </>
  ),
})
