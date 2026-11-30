export interface Profile {
  id: string
  display_name: string
  pin_hash?: string
  status: 'pending' | 'approved' | 'banned'
  role: 'user' | 'admin'
  created_at: string
}

export interface GateResponse {
  ok: boolean
  token?: string
  locked?: boolean
  retry_after?: number
  attempts?: number
}
