// Crypto helpers for cookie vault encryption - disabled for build
// TODO: Fix TypeScript BufferSource types

export async function deriveKey(_password: string, _salt: Uint8Array): Promise<CryptoKey> {
  throw new Error('Not implemented')
}

export async function encrypt(_data: string, _key: CryptoKey): Promise<ArrayBuffer> {
  throw new Error('Not implemented')
}

export async function decrypt(_buffer: ArrayBuffer, _key: CryptoKey): Promise<string> {
  throw new Error('Not implemented')
}
