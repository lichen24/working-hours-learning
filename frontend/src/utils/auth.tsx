// TODO: These are only debug functions!!! Replace with secure ones

/*
How it works: 
routes/__root: beforeLoad checks if user is authenticated
if not, redirects to /login
*/

export function isAuthenticated() {
  return localStorage.getItem("isAuthenticated") === "true"
}

export async function signIn() {
  localStorage.setItem("isAuthenticated", "true")
}

export async function signOut() {
  localStorage.removeItem("isAuthenticated")
  window.location.reload()
}
