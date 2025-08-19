import { Privilege } from "../user/enums"

export interface StaffProfile {
  role?: {
    name: string
    type: string
  }
  user: {
    account: {
      username: string
      privilege: Privilege
    }
    id: string
    firstName: string
    lastName: string
    discordUsername: string | null
    linkedInLink: string | null
  }
}

export interface Staff {
  data: {
    type: string
    users: {
      role?: {
        name: string
        type: string
      }
      user: {
        account: {
          username: string
          privilege: Privilege
        }
        id: string
        firstName: string
        lastName: string
        discordUsername: string | null
        linkedInLink: string | null
      }
    }[]
  }[]
}
