export interface Note {
  id: string
  createdAt: Date
  updatedAt: Date
  userTarget: string
  userWriter: string
  note: string
  accountId: string | null
}
