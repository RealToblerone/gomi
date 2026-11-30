// Epoxy TLS WASM loader for service worker
export async function loadEpoxyWasm(): Promise<WebAssembly.Module> {
  const response = await fetch('/uv/epoxy.wasm')
  const bytes = await response.arrayBuffer()
  return WebAssembly.compile(bytes)
}
