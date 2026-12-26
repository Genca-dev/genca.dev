import { useLayoutEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Reveal({ children, className = '', delayMs = 0 }) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [armed, setArmed] = useState(false)
  const [visible, setVisible] = useState(false)

  useLayoutEffect(() => {
    if (reducedMotion) {
      setArmed(false)
      setVisible(true)
      return undefined
    }

    setArmed(true)
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold: 0.16, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <div
      ref={ref}
      className={`reveal ${armed ? 'reveal-armed' : ''} ${visible ? 'reveal-visible' : ''} ${className}`.trim()}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  )
}
