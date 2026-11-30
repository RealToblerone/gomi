export interface Game {
  id: string
  title: string
  description: string
  author: string
  source: string
  license: string
  iframeUrl: string
  thumbnail: string
  tags: string[]
  saveSlots: number
}

export interface SaveSlot {
  slot: number
  payload: any
  updatedAt: number
}

export interface LeaderboardEntry {
  gameId: string
  userId: string
  score: number
  createdAt: string
}
