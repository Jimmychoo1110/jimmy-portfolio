import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function SplitText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.split-char', { opacity: 0, y: 80, rotateX: -70, filter: 'blur(12px)' }, { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', duration: .9, stagger: .055, ease: 'power3.out', delay: .1, clearProps: 'filter' })
    }, ref)
    return () => ctx.revert()
  }, [])
  return <h1 ref={ref} className={className} aria-label={text}>{[...text].map((char, i) => <span className="split-char inline-block" aria-hidden="true" key={`${char}-${i}`}>{char === ' ' ? '\u00a0' : char}</span>)}</h1>
}
