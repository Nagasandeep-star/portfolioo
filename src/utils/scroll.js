export function scrollToSection(href) {
  if (!href.startsWith('#')) return

  const targetId = href.slice(1)
  const targetElement = document.getElementById(targetId)

  if (targetElement) {
    const navbarHeight = 80 // Approximate navbar height
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    })

    // Update URL without scrolling
    history.pushState(null, '', href)
  }
}

export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export function throttle(func, limit) {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}