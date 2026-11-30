export interface Track {
  id: string
  title: string
  artist: string
  artwork?: string
  src: string
  type: 'proxied' | 'local'
}

export interface Movie {
  id: string
  title: string
  description: string
  providers: string[]
  thumbnail: string
}
