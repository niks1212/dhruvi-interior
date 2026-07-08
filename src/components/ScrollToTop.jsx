import useScrollTop from '../hooks/useScrollTop.js'

// Invisible utility component: resets scroll position on route change
export default function ScrollToTop() {
  useScrollTop()
  return null
}
