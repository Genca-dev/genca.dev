export function isHomePath(pathname = window.location.pathname) {
  return pathname === '/' || pathname === '/index.html'
}
