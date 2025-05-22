export interface NoteCreatePayload {
  userTarget: string
  userWriter: string
  note: string
}

export interface NoteUpdatePayload {
  note: string
}
