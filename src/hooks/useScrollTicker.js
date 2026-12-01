import { useEffect } from 'react'

// Drives the marquee: drifts at a base speed, speeds up and reverses with the
// user's scrolling, then eases back to base while keeping its last direction.
export default function useScrollTicker(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const base = 55
    let x = 0
    let dir = -1
    let speed = base
    let vel = -base
    let loop = 0
    let n = 0
    let last = performance.now()
    let lastY = window.scrollY
    let lastWheel = 0
    let raf = 0

    const kick = (d, dt) => {
      if (!d) return
      dir = d > 0 ? -1 : 1
      const v = Math.min((Math.abs(d) / dt) * 0.25, 800)
      speed = Math.max(speed, v)
    }
    let lastScrollT = performance.now()
    const onScroll = () => {
      const now = performance.now()
      const dt = Math.max(now - lastScrollT, 8) / 1000
      lastScrollT = now
      const y = window.scrollY
      kick(y - lastY, dt)
      lastY = y
    }
    const onWheel = (e) => {
      const now = performance.now()
      const dt = Math.max(now - lastWheel, 8) / 1000
      lastWheel = now
      kick(e.deltaY, dt)
    }

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      speed = base + (speed - base) * Math.exp(-dt * 5)
      if (n++ % 30 === 0) loop = el.scrollWidth / 2
      vel += (dir * speed - vel) * (1 - Math.exp(-dt * 7))
      x += vel * dt
      if (loop > 0) {
        while (x <= -loop) x += loop
        while (x > 0) x -= loop
      }
      el.style.transform = `translate3d(${x}px,0,0)`
      raf = requestAnimationFrame(frame)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: true })
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', onWheel)
    }
  }, [ref])
}
