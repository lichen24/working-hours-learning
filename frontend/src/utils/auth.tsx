// TODO: These are only debug functions!!! Replace with secure ones

/*
How it works: 
routes/__root: beforeLoad checks if user is authenticated
if not, redirects to /login
*/

export const isAuthenticated = () =>
  localStorage.getItem("isAuthenticated") === "true"

export const signIn = () => localStorage.setItem("isAuthenticated", "true")

export const signOut = () => {
  localStorage.removeItem("isAuthenticated")
  window.location.reload()
}
