// In-page anchors on "/", absolute "/#…" links on subpages (Impressum, Datenschutz).
export function useHomeLink() {
  const route = useRoute()
  return (hash: string) => (route.path === '/' ? `#${hash}` : `/#${hash}`)
}
