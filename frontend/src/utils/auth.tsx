// TODO: These are only debug functions!!! Replace with secure ones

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
