// src/components/ScrollToTop.jsx (create this new file)
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0) // Scroll to top on every route change
  }, [pathname])

  return null
}

export default ScrollToTop