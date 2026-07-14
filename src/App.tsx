import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { MotionValue } from 'framer-motion'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, Sparkles } from 'lucide-react'
import SplitText from './components/SplitText'
import ProfileCard from './components/ProfileCard'
import Lightning from './components/Lightning'

const fadeEase = [0.25, 0.1, 0.25, 1] as const
const heroAvatarSrc = './assets/jimmy-hero-avatar-cutout-v2.webp'

const contactDetails = {
  region: '浙江杭州',
  email: 'Jimmychoo1110@foxmail.com',
  wechat: 'zjm492918453',
}

const metrics = [
  { value: '5.8w+', label: '团队累计线索获客' },
  { value: '480+', label: '招商签店成果' },
  { value: '+121%', label: '客户见面率提升' },
  { value: '-108%', label: '签约成本同比下降' },
]

const strengths = [
  {
    name: '增长策略',
    description: '能把业务目标拆成渠道、预算、内容、线索和转化动作，建立可复盘的增长路径。',
  },
  {
    name: '销售中台',
    description: '熟悉销售团队从线索到签约的全链路管理，能把一线动作变成标准化作战系统。',
  },
  {
    name: '数据洞察',
    description: '把过程指标变成管理语言，用漏斗、日报和追踪机制持续推动业务迭代。',
  },
  {
    name: '团队搭建',
    description: '从 0-1 搭建获客、销售、培训相关组织能力，让团队能力沉淀为可复制资产。',
  },
  {
    name: 'AI 落地',
    description: '将 AI 外呼、话术框架和业务流程结合到真实增长场景，并跑通成熟应用流程。',
  },
  {
    name: '培训赋能',
    description: '具备课程、SOP、知识库和新人培养体系建设经验，能提升组织执行一致性。',
  },
]

const timeline = [
  ['2023.09 - 至今', '乐刻健身 招商加盟事业部', '销售中台负责人'],
  ['2021.12 - 2023.09', '乐刻健身 Litta 事业部', '销售 / 增长策略'],
  ['2019.04 - 2021.08', '潘哒教育科技有限公司', '区域销售总监 / 课程顾问'],
]

const marqueeImages = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
]

const projects = [
  {
    category: 'Acquisition Engine',
    pillars: ['团队搭建及人才引进', '制定获客增长策略', '建立前后端高效协同机制', '动态监测优化获客方式'],
    title: '获客体系从 0-1 建设并规模化',
    summary: '搭建公域投放、内容、直播及站内获客体系，让团队获客成为全国销售签约主流渠道。',
    impact: ['线索 5.8w+', '签店 480+', '单线索成本 -30%'],
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    ],
  },
  {
    category: 'Sales Data Hub',
    title: '销售数据中枢与漏斗化管理',
    summary: '建立自动化数据日报和关键过程指标体系，将一线动作转化为可追踪、可复盘、可迭代的作战系统。',
    impact: ['见面率 +121%', '签约率 +100%', '过程指标 +100%'],
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    ],
  },
  {
    category: 'Conversion System',
    title: '线索盘点与组织转化提效',
    summary: '深入全国线索跟进情况，建立意向分层与精细化运营机制，击穿线索跟进深度。',
    impact: ['公域签约率 +126%', '站内签约率 +66.7%', '管理效率提升'],
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    ],
  },
  {
    category: 'AI Operation',
    title: 'AI 外呼流程落地业务增长',
    summary: '组织电销团队搭建 AI 话术框架，训练外呼模型，跑通可成熟应用于业务的 AI 外呼流程。',
    impact: ['带店加盟 98 家', '业绩占比 63%', '激活 70000+ 线索'],
    images: [
      'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
      'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
      'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
    ],
  },
]

type FadeInProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  x?: number
  y?: number
}

function FadeIn({ children, className = '', delay = 0, duration = 0.7, x = 0, y = 30 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: fadeEase }}
    >
      {children}
    </motion.div>
  )
}

type OutlinePoint = {
  x: number
  y: number
}

type OutlinePath = {
  points: OutlinePoint[]
  mode: 'silhouette' | 'fallback'
}

function loadOutlineImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

function isOpaque(data: Uint8ClampedArray, width: number, height: number, x: number, y: number, threshold: number) {
  if (x < 0 || y < 0 || x >= width || y >= height) return false
  return data[(y * width + x) * 4 + 3] > threshold
}

function isEdgePixel(data: Uint8ClampedArray, width: number, height: number, x: number, y: number, threshold: number) {
  if (!isOpaque(data, width, height, x, y, threshold)) return false

  return (
    !isOpaque(data, width, height, x - 1, y, threshold) ||
    !isOpaque(data, width, height, x + 1, y, threshold) ||
    !isOpaque(data, width, height, x, y - 1, threshold) ||
    !isOpaque(data, width, height, x, y + 1, threshold)
  )
}

function simplifyOutline(points: OutlinePoint[], step: number) {
  if (points.length <= step * 2) return points
  const simplified: OutlinePoint[] = []

  for (let index = 0; index < points.length; index += step) {
    simplified.push(points[index])
  }

  return simplified
}

function traceAlphaOutline(data: Uint8ClampedArray, width: number, height: number, threshold: number) {
  let startX = -1
  let startY = -1

  for (let y = 0; y < height && startX === -1; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (isEdgePixel(data, width, height, x, y, threshold)) {
        startX = x
        startY = y
        break
      }
    }
  }

  if (startX === -1 || startY === -1) return []

  const neighbors = [
    [0, -1],
    [1, -1],
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
  ] as const
  const outline: OutlinePoint[] = [{ x: startX, y: startY }]
  let currentX = startX
  let currentY = startY
  let previousDirection = 7
  const maxSteps = width * height * 4

  for (let step = 0; step < maxSteps; step += 1) {
    let found = false
    const searchStart = (previousDirection + 1) % neighbors.length

    for (let offset = 0; offset < neighbors.length; offset += 1) {
      const direction = (searchStart + offset) % neighbors.length
      const nextX = currentX + neighbors[direction][0]
      const nextY = currentY + neighbors[direction][1]

      if (isEdgePixel(data, width, height, nextX, nextY, threshold)) {
        if (nextX === startX && nextY === startY && outline.length > 16) {
          return simplifyOutline(outline, 2)
        }

        outline.push({ x: nextX, y: nextY })
        previousDirection = (direction + 4) % neighbors.length
        currentX = nextX
        currentY = nextY
        found = true
        break
      }
    }

    if (!found) break
  }

  return simplifyOutline(outline, 2)
}

function fallbackOutline(): OutlinePath {
  const points: OutlinePoint[] = []

  for (let index = 0; index <= 180; index += 1) {
    const angle = (index / 180) * Math.PI * 2
    points.push({
      x: 0.5 + Math.cos(angle) * 0.31,
      y: 0.48 + Math.sin(angle) * 0.4,
    })
  }

  return { points, mode: 'fallback' }
}

async function extractOutline(src: string): Promise<OutlinePath> {
  try {
    const image = await loadOutlineImage(src)
    const width = 360
    const height = Math.max(1, Math.round((image.naturalHeight / image.naturalWidth) * width))
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (!context) return fallbackOutline()

    context.drawImage(image, 0, 0, width, height)
    const { data } = context.getImageData(0, 0, width, height)
    const traced = traceAlphaOutline(data, width, height, 42)
    if (traced.length < 48) return fallbackOutline()

    return {
      mode: 'silhouette',
      points: traced.map((point) => ({
        x: point.x / width,
        y: point.y / height,
      })),
    }
  } catch {
    return fallbackOutline()
  }
}

function sampleOutline(points: OutlinePoint[], progress: number) {
  if (points.length === 0) return { x: 0.5, y: 0.5 }
  const wrapped = progress - Math.floor(progress)
  const scaled = wrapped * points.length
  const index = Math.floor(scaled) % points.length
  const nextIndex = (index + 1) % points.length
  const local = scaled - Math.floor(scaled)
  const current = points[index]
  const next = points[nextIndex]

  return {
    x: current.x + (next.x - current.x) * local,
    y: current.y + (next.y - current.y) * local,
  }
}

function hashNoise(value: number) {
  return (Math.sin(value * 12.9898) * 43758.5453) % 1
}

function smoothNoise(x: number, y: number) {
  const floorX = Math.floor(x)
  const floorY = Math.floor(y)
  const localX = x - floorX
  const localY = y - floorY
  const topLeft = hashNoise(floorX + floorY * 57)
  const topRight = hashNoise(floorX + 1 + floorY * 57)
  const bottomLeft = hashNoise(floorX + (floorY + 1) * 57)
  const bottomRight = hashNoise(floorX + 1 + (floorY + 1) * 57)
  const easeX = localX * localX * (3 - 2 * localX)
  const easeY = localY * localY * (3 - 2 * localY)
  const top = topLeft * (1 - easeX) + topRight * easeX
  const bottom = bottomLeft * (1 - easeX) + bottomRight * easeX

  return top * (1 - easeY) + bottom * easeY
}

function fractalNoise(x: number, time: number, octaves = 7) {
  let value = 0
  let amplitude = 10
  let frequency = 1

  for (let octave = 0; octave < octaves; octave += 1) {
    value += amplitude * smoothNoise(x * frequency + octave * 31, time * frequency * 0.32)
    amplitude *= 0.58
    frequency *= 1.7
  }

  return value
}

function ElectricOutline({ imageSrc }: { imageSrc: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const boundsRef = useRef<HTMLDivElement | null>(null)
  const outlineRef = useRef<OutlinePath>(fallbackOutline())
  const frameRef = useRef(0)
  const lastTimeRef = useRef(performance.now())
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    extractOutline(imageSrc).then((outline) => {
      if (cancelled) return
      outlineRef.current = outline
      setReady(true)
    })

    return () => {
      cancelled = true
    }
  }, [imageSrc])

  useEffect(() => {
    if (!ready) return undefined

    const canvas = canvasRef.current
    const bounds = boundsRef.current
    if (!canvas || !bounds) return undefined

    const context = canvas.getContext('2d')
    if (!context) return undefined

    const padding = 34
    let width = 0
    let height = 0
    let dpr = 1

    const resize = () => {
      const rect = bounds.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      width = rect.width + padding * 2
      height = rect.height + padding * 2
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawPath = (
      time: number,
      color: string,
      lineWidth: number,
      blur: number,
      jitter: number,
      density: number,
      dash: number[] = [],
      dashSpeed = 0,
    ) => {
      const { points, mode } = outlineRef.current
      const contentWidth = width - padding * 2
      const contentHeight = height - padding * 2
      const samples = Math.max(points.length * 2, mode === 'silhouette' ? 260 : 180)
      const pulse = 0.68 + Math.sin(time * 3.6) * 0.18 + Math.sin(time * 7.4) * 0.07

      context.save()
      context.globalCompositeOperation = 'lighter'
      context.strokeStyle = color
      context.lineWidth = lineWidth
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.shadowColor = 'rgba(255, 255, 255, 0.92)'
      context.shadowBlur = blur
      context.setLineDash(dash)
      context.lineDashOffset = -time * dashSpeed
      context.beginPath()

      for (let index = 0; index <= samples; index += 1) {
        const progress = index / samples
        const point = sampleOutline(points, progress)
        const before = sampleOutline(points, Math.max(0, progress - 0.004))
        const after = sampleOutline(points, Math.min(1, progress + 0.004))
        const tangentX = after.x - before.x
        const tangentY = after.y - before.y
        const length = Math.hypot(tangentX, tangentY) || 1
        const normalX = -tangentY / length
        const normalY = tangentX / length
        const liveWave =
          Math.sin(progress * Math.PI * density + time * 4.4) * 0.66 +
          Math.sin(progress * Math.PI * (density * 0.47) - time * 3.1 + 1.4) * 0.29 +
          Math.sin(progress * Math.PI * 18 + time * 7.8) * 0.05
        const waveOffset = liveWave * jitter * pulse * 2
        const x = padding + point.x * contentWidth + normalX * waveOffset
        const y = padding + point.y * contentHeight + normalY * waveOffset

        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }

      context.closePath()
      context.stroke()
      context.restore()
    }

    const draw = (time: number) => {
      lastTimeRef.current = time

      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, height)

      const seconds = time / 1000
      drawPath(seconds, 'rgba(255, 255, 255, 0.18)', 5.2, 23, 2.7, 38)
      drawPath(seconds + 0.7, 'rgba(255, 255, 255, 0.3)', 2.8, 14, 1.9, 52)
      drawPath(seconds + 0.2, 'rgba(255, 255, 255, 0.9)', 1.15, 8, 1.25, 76)
      drawPath(seconds + 1.4, 'rgba(255, 255, 255, 0.58)', 0.7, 4, 0.75, 112)
      drawPath(seconds, 'rgba(255, 255, 255, 0.96)', 0.85, 10, 1.05, 68, [16, 96], 56)
      drawPath(seconds + 0.45, 'rgba(255, 255, 255, 0.72)', 0.6, 7, 0.7, 96, [8, 132], -42)

      frameRef.current = window.requestAnimationFrame(draw)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(bounds)
    resize()
    lastTimeRef.current = performance.now()
    frameRef.current = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(frameRef.current)
      observer.disconnect()
    }
  }, [ready])

  return (
    <div className="electric-outline" ref={boundsRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}

function GlassFilter() {
  return (
    <svg className="glass-filter-svg" aria-hidden="true" focusable="false">
      <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.001 0.005"
          numOctaves="1"
          seed="17"
          result="turbulence"
        />
        <feComponentTransfer in="turbulence" result="mapped">
          <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
          <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
          <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
        </feComponentTransfer>
        <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
        <feSpecularLighting
          in="softMap"
          surfaceScale="5"
          specularConstant="1"
          specularExponent="100"
          lightingColor="white"
          result="specLight"
        >
          <fePointLight x="-200" y="-200" z="300" />
        </feSpecularLighting>
        <feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage" />
        <feDisplacementMap in="SourceGraphic" in2="softMap" scale="140" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}

function AnimatedCharacter({
  char,
  index,
  total,
  progress,
}: {
  char: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const end = Math.min(1, start + 0.18)
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  const displayChar = char === ' ' ? '\u00A0' : char

  return (
    <span className="relative inline-block">
      <span className="opacity-0">{displayChar}</span>
      <motion.span className="absolute inset-0" style={{ opacity }} aria-hidden="true">
        {displayChar}
      </motion.span>
    </span>
  )
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })
  const chars = Array.from(text)

  return (
    <p
      ref={ref}
      className="max-w-[720px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
      aria-label={text}
    >
      {chars.map((char, index) => (
        <AnimatedCharacter
          key={`${char}-${index}`}
          char={char}
          index={index}
          total={chars.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  )
}

function syncButtonGlow(event: ReactPointerEvent<HTMLAnchorElement>) {
  const button = event.currentTarget
  const rect = button.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  const hue = 218 + (event.clientX / Math.max(1, window.innerWidth)) * 118

  button.style.setProperty('--glow-x', `${x.toFixed(1)}px`)
  button.style.setProperty('--glow-y', `${y.toFixed(1)}px`)
  button.style.setProperty('--glow-hue', hue.toFixed(1))
}

function ContactButton({ className = '' }: { className?: string }) {
  return (
    <a
      className={`liquid-glass-button inline-flex items-center gap-2 whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition duration-700 hover:scale-[1.035] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      href="#contact"
      onPointerMove={syncButtonGlow}
    >
      <span className="liquid-glass-button__edge" aria-hidden="true" />
      <span className="liquid-glass-button__content">
        <Mail className="h-4 w-4" aria-hidden="true" />
        <span>Contact Me</span>
      </span>
    </a>
  )
}

function LiveProjectButton() {
  return (
    <a
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
      href="#contact"
    >
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span>Live Project</span>
    </a>
  )
}

function HeroSection() {
  const navItems = [
    ['About', '#about'],
    ['Skills', '#services'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  return (
    <section className="relative flex h-screen min-h-[680px] flex-col overflow-x-clip bg-[#0C0C0C]" id="hero">
      <FadeIn delay={0} y={-20}>
        <nav className="relative z-30 mx-auto flex w-[calc(100%-3rem)] max-w-[480px] justify-between pt-6 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] sm:max-w-[520px] md:max-w-[660px] md:pt-8 md:text-lg lg:max-w-[780px] lg:text-[1.4rem]">
          {navItems.map(([label, href]) => (
            <a className="transition duration-200 hover:opacity-70" href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>
      </FadeIn>

      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Lightning hue={0} xOffset={0} speed={1} intensity={0.9} size={1.12} />
      </div>

      <div className="hero-title relative z-20 mt-6 overflow-visible px-4 text-center sm:mt-4 md:-mt-5">
        <SplitText text="HI, I'M JIMMY" className="hero-heading mx-auto inline-block whitespace-nowrap text-center text-[11.5vw] font-black uppercase leading-none tracking-tight sm:text-[10.5vw] md:text-[10vw] lg:text-[10.5vw] xl:text-[9.5vw]" />
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <div className="electric-portrait">
            <ElectricOutline imageSrc={heroAvatarSrc} />
            <img
              className="electric-avatar relative z-10 w-full select-none object-contain"
              src={heroAvatarSrc}
              alt="Jimmy Zhou profile portrait"
              draggable="false"
            />
          </div>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex flex-col items-start justify-end gap-4 px-6 pb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-5 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="w-[min(100%,190px)] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:w-[260px] md:w-[320px]">
            sales operations / growth acquisition / data conversion / AI business application
          </p>
        </FadeIn>
        <FadeIn className="max-w-full self-end sm:self-auto" delay={0.5} y={20}>
          <ContactButton className="max-w-full" />
        </FadeIn>
      </div>
    </section>
  )
}

function MarqueeSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [offset, setOffset] = useState(0)
  const rowOne = marqueeImages.slice(0, 11)
  const rowTwo = marqueeImages.slice(11)

  useEffect(() => {
    const handleScroll = () => {
      const node = sectionRef.current
      if (!node) return
      setOffset((window.scrollY - node.offsetTop + window.innerHeight) * 0.3)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const renderRow = (images: string[], reverse = false) => (
    <div
      className="flex w-max gap-3 will-change-transform"
      style={{ transform: `translateX(${reverse ? -(offset - 200) : offset - 200}px)` }}
    >
      {Array.from({ length: 3 }).flatMap((_, repeatIndex) =>
        images.map((src, index) => (
          <img
            className="h-[190px] w-[300px] rounded-2xl object-cover sm:h-[230px] sm:w-[360px] lg:h-[270px] lg:w-[420px]"
            src={src}
            alt=""
            loading="lazy"
            key={`${repeatIndex}-${index}-${src}`}
          />
        )),
      )}
    </div>
  )

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="grid gap-3">
        {renderRow(rowOne)}
        {renderRow(rowTwo, true)}
      </div>
    </section>
  )
}

function AboutSection() {
  const aboutText =
    '我是一名销售运营与增长策略负责人，擅长从业务结果出发搭建获客、转化、数据中枢和团队赋能体系。在乐刻健身招商加盟业务中，主导销售获客团队规模化、转化链路建设与 AI 外呼能力落地，推动销售团队形成更高效的数据化作战方式。'

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
      id="about"
    >
      <FadeIn className="absolute left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]" delay={0.1} x={-80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          loading="lazy"
        />
      </FadeIn>
      <FadeIn className="absolute bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]" delay={0.25} x={-80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          loading="lazy"
        />
      </FadeIn>
      <FadeIn className="absolute right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]" delay={0.15} x={80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          loading="lazy"
        />
      </FadeIn>
      <FadeIn className="absolute bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]" delay={0.3} x={80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          loading="lazy"
        />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            About me
          </h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText text={aboutText} />
          <ContactButton />
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section className="relative rounded-t-[40px] bg-white px-5 py-14 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-16 md:rounded-t-[60px] md:px-10 md:py-20" id="services">
      <FadeIn>
        <h2 className="mb-10 text-center text-[clamp(3rem,10vw,130px)] font-black uppercase leading-none tracking-tight sm:mb-12 md:mb-16">
          Skills
        </h2>
      </FadeIn>
      <div className="mx-auto grid max-w-6xl md:grid-cols-2">
        {strengths.map((item, index) => (
          <FadeIn delay={index * 0.1} key={item.name}>
            <article className="grid h-full gap-4 border-t border-[rgba(12,12,12,0.15)] py-6 md:grid-cols-[84px_1fr] md:gap-6 md:border-r md:px-6 md:py-8 md:even:border-r-0 md:[&:nth-last-child(-n+2)]:border-b">
              <div className="text-[clamp(2.5rem,6vw,76px)] font-black leading-none text-[#0C0C0C]">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="self-center">
                <h3 className="text-[clamp(1rem,1.7vw,1.6rem)] font-medium uppercase tracking-normal">
                  {item.name}
                </h3>
                <p className="mt-2 max-w-2xl text-[clamp(0.82rem,1.15vw,1rem)] font-light leading-relaxed opacity-60">
                  {item.description}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

type Project = (typeof projects)[number]

function ProjectCardBody({ project, index }: { project: Project; index: number }) {
  return (
    <>
      <div className="grid gap-6 pb-6 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-8">
        <div className="hero-heading text-[clamp(3rem,10vw,140px)] font-black leading-none">
          {String(index + 1).padStart(2, '0')}
        </div>
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/65">
            {project.category}
          </p>
          <h3 className="max-w-3xl text-[clamp(1.65rem,4vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-[#D7E2EA]">
            {project.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-[#D7E2EA]/75 md:text-lg">
            {project.summary}
          </p>
        </div>
        <div className="md:justify-self-end">
          <LiveProjectButton />
        </div>
      </div>

      {index === 0 && 'pillars' in project && project.pillars ? (
        <div className="grid gap-4 md:grid-cols-[0.4fr_0.6fr]">
          <div className="grid gap-4">
            <div className="relative min-h-[260px] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img className="absolute inset-0 h-full w-full object-cover" src={project.images[0]} alt="" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/25" />
              <ol className="relative flex min-h-[260px] flex-col justify-center px-7 py-6 text-[#D7E2EA] sm:px-9">
                {project.pillars.map((item, pillarIndex) => (
                  <li className="flex items-baseline gap-3 border-b border-white/20 py-3 last:border-b-0" key={item}>
                    <span className="text-xs font-bold tracking-widest text-white/50">0{pillarIndex + 1}</span>
                    <span className="text-[clamp(1rem,1.45vw,1.35rem)] font-black leading-tight">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="min-h-[340px] rounded-[40px] border border-white/20 bg-[#111] p-6 sm:rounded-[50px] sm:p-8 md:rounded-[60px]">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-white/45">Acquisition Channels</p>
              <h4 className="mb-6 text-2xl font-black text-[#D7E2EA]">获客三大路径：</h4>
              <div className="grid gap-3">
                {['站内', '公域', '个人'].map((channel, channelIndex) => (
                  <div className="grid grid-cols-[56px_1fr] items-center gap-3" key={channel}>
                    <span className="text-sm font-bold text-[#D7E2EA]">{channel}:</span>
                    <div
                      aria-label={`${channel}图片预留位置`}
                      className="flex h-16 items-center justify-center rounded-[22px] border border-dashed border-white/30 bg-white/[0.025] text-[10px] font-medium uppercase tracking-[0.18em] text-white/25"
                    >
                      Image 0{channelIndex + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid min-h-[616px] grid-rows-[300px_minmax(0,1fr)] gap-4 rounded-[40px] border border-white/20 bg-[#111] p-4 sm:rounded-[50px] sm:p-5 md:rounded-[60px]">
            <div className="relative overflow-hidden rounded-[30px] border border-white/20 bg-[#090909] sm:rounded-[40px]">
              <img className="h-full w-full object-cover brightness-[.72] saturate-[.82] contrast-[1.08]" src={`${import.meta.env.BASE_URL}images/project-01-content-matrix.webp`} alt="招商内容账号矩阵与直播间" loading="lazy" decoding="async" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/85 to-transparent px-5 pb-5 pt-14">
                <p className="text-xs font-medium leading-relaxed text-[#D7E2EA] sm:text-sm">建立内容账号矩阵，打造招商销售获客直播间；打造公域心智体系，一年共计产出 300 余条素材，24h 持续向公众宣传项目优势，提升用户认知</p>
              </div>
            </div>
            <div className="rounded-[30px] bg-[#0A0A0A] p-5 sm:rounded-[40px] sm:p-7">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Performance Overview</p>
                  <h4 className="mt-2 text-xl font-black text-[#D7E2EA]">核心获客成果</h4>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/30">Project 01</span>
              </div>
              <div className="grid h-[190px] grid-cols-3 items-end gap-4 border-b border-white/20 px-1">
                {project.impact.map((item, impactIndex) => (
                  <div className="flex h-full flex-col justify-end gap-2" key={item}>
                    <span className="text-center text-xs font-black text-[#D7E2EA] sm:text-sm">{item}</span>
                    <div
                      className="w-full rounded-t-[18px] border border-white/25 bg-gradient-to-t from-[#52616d] to-[#D7E2EA] shadow-[0_0_28px_rgba(215,226,234,0.12)]"
                      style={{ height: `${[88, 70, 52][impactIndex]}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : index === 1 ? (
        <div>
          <div className="mb-4 grid gap-3 rounded-[34px] border border-white/20 bg-[#111] p-5 sm:grid-cols-3 sm:rounded-[44px] sm:p-6">
            {['电销团队管理', 'CRM 搭建', '招商转化提效'].map((ability, abilityIndex) => (
              <div className="flex items-center gap-3 border-b border-white/15 pb-3 last:border-b-0 sm:border-b-0 sm:border-r sm:pb-0 sm:last:border-r-0" key={ability}>
                <span className="text-xs font-black text-white/35">0{abilityIndex + 1}</span>
                <span className="text-[clamp(1rem,1.55vw,1.35rem)] font-black text-[#D7E2EA]">{ability}</span>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <section className="relative isolate flex min-h-[520px] flex-col overflow-hidden rounded-[40px] border border-white/20 bg-[#111] p-6 sm:rounded-[50px]">
              <img className="absolute inset-0 -z-20 h-full w-full object-cover" src={project.images[0]} alt="" loading="lazy" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/90 via-black/80 to-black/95" />
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Foundation / CRM</p>
              <h4 className="mt-3 text-2xl font-black leading-tight text-[#D7E2EA]">完成中枢基础建设<br />拆除信息盲盒</h4>
              <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-white/65">
                <li><strong className="text-white">CRM 流程优化：</strong>从 0-1 建立关键数据拉取，招商使用率提升至 99%</li>
                <li><strong className="text-white">日报与告警：</strong>线索跟进率由 71% 提升至 98%</li>
                <li><strong className="text-white">渠道拆分：</strong>个人推荐来源细分，外呼沟通实时留痕</li>
              </ul>
              <div className="mt-auto rounded-[26px] border border-white/15 bg-[#090909] p-4">
                <div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold">CRM LIVE FEED</span><span className="h-2 w-2 rounded-full bg-[#D7E2EA] shadow-[0_0_12px_white]" /></div>
                {['公域线索跟进', '站内渠道回访', '个人推荐录入'].map((label, rowIndex) => (
                  <div className="flex items-center justify-between border-t border-white/10 py-2 text-[11px]" key={label}>
                    <span className="text-white/55">{label}</span><span className="rounded-full border border-white/20 px-2 py-1 font-bold">{[98, 94, 99][rowIndex]}%</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="relative isolate flex min-h-[520px] flex-col overflow-hidden rounded-[40px] border border-white/20 bg-[#111] p-6 sm:rounded-[50px]">
              <img className="absolute inset-0 -z-20 h-full w-full object-cover" src={project.images[1]} alt="" loading="lazy" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/90 via-black/80 to-black/95" />
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Dashboard / Ranking</p>
              <h4 className="mt-3 text-2xl font-black leading-tight text-[#D7E2EA]">围绕招商飞轮<br />建立三渠道看板</h4>
              <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-white/65">
                <li><strong className="text-white">作战地图：</strong>从 0-1 建立可依赖的事业部数据看板</li>
                <li><strong className="text-white">公域见面率：</strong>24.4% → 35.8%</li>
                <li><strong className="text-white">站内见面率：</strong>6.1% → 8.9%</li>
              </ul>
              <div className="mt-auto rounded-[26px] border border-white/15 bg-[#090909] p-4">
                <div className="mb-4 flex items-end justify-between"><span className="text-xs font-bold">渠道数据看板</span><span className="text-[9px] uppercase tracking-widest text-white/30">Weekly</span></div>
                {[['公域', 86, '35.8%'], ['站内', 62, '8.9%'], ['个人', 74, '98%']].map(([label, width, value]) => (
                  <div className="mb-3 last:mb-0" key={String(label)}>
                    <div className="mb-1.5 flex justify-between text-[10px]"><span>{label}</span><strong>{value}</strong></div>
                    <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#52616d] to-[#D7E2EA]" style={{ width: `${width}%` }} /></div>
                  </div>
                ))}
              </div>
            </section>

            <section className="relative isolate flex min-h-[520px] flex-col overflow-hidden rounded-[40px] border border-white/20 bg-[#111] p-6 sm:rounded-[50px]">
              <img className="absolute inset-0 -z-20 h-full w-full object-cover" src={project.images[2]} alt="" loading="lazy" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/90 via-black/80 to-black/95" />
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Efficiency / Conversion</p>
              <h4 className="mt-3 text-2xl font-black leading-tight text-[#D7E2EA]">运营效能增强<br />招商转化提效</h4>
              <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-white/65">
                <li><strong className="text-white">电销提效：</strong>对接率由 10% 提升至 16%</li>
                <li><strong className="text-white">签约落地：</strong>签约率 2.42%，完成 34 家区域落地</li>
                <li><strong className="text-white">AI 外呼：</strong>对接 189 条线索，持续优化转化链路</li>
              </ul>
              <div className="mt-auto rounded-[26px] border border-white/15 bg-[#090909] p-4">
                <div className="mb-4 flex items-end justify-between"><span className="text-xs font-bold">转化漏斗</span><span className="text-[9px] uppercase tracking-widest text-white/30">Live</span></div>
                {[['线索池', '15,338', '100%'], ['有效对接', '2,479', '72%'], ['签约', '60', '48%'], ['区域落地', '34', '34%']].map(([label, value, width]) => (
                  <div className="mx-auto mb-2 flex h-8 items-center justify-between rounded-lg border border-white/15 bg-white/[0.04] px-3 text-[10px] last:mb-0" key={label} style={{ width }}>
                    <span className="truncate text-white/55">{label}</span><strong className="ml-2">{value}</strong>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      ) : index === 2 ? (
        <div className="grid gap-4 md:grid-cols-[0.46fr_0.54fr]">
          <div className="grid gap-4">
            <div className="relative min-h-[250px] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img className="absolute inset-0 h-full w-full object-cover" src={project.images[0]} alt="" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
              <ol className="relative flex min-h-[250px] flex-col justify-center px-7 py-5 text-[#D7E2EA] sm:px-9">
                {['深入一线找问题', '线索盘点提转化', '建立机制提效率'].map((item, itemIndex) => (
                  <li className="flex items-baseline gap-3 border-b border-white/20 py-3 last:border-b-0" key={item}>
                    <span className="text-xs font-bold tracking-widest text-white/50">0{itemIndex + 1}</span>
                    <span className="text-[clamp(1rem,1.45vw,1.35rem)] font-black leading-tight">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative min-h-[350px] overflow-hidden rounded-[40px] border border-white/20 sm:rounded-[50px] md:rounded-[60px]">
              <img className="absolute inset-0 h-full w-full object-cover" src={project.images[1]} alt="" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/95" />
              <div className="relative grid min-h-[350px] content-center gap-4 p-6 sm:p-8">
                {[
                  ['深入一线找问题', '前往福州、济南驻扎并实现双城签约 5 家，抓住破局关键问题'],
                  ['线索盘点提转化', '基于一线经验对招商线索进行盘点，并提升线索跟进效率'],
                  ['建立机制提效率', '建立严格的线索跟进及项目落地匹配奖惩机制，提升各大区管理效率'],
                ].map(([title, description], detailIndex) => (
                  <div className="border-b border-white/15 pb-4 last:border-b-0 last:pb-0" key={title}>
                    <div className="mb-1.5 flex items-center gap-2"><span className="text-[10px] font-black text-white/35">0{detailIndex + 1}</span><h4 className="text-base font-black text-[#D7E2EA]">{title}</h4></div>
                    <p className="pl-6 text-xs font-light leading-relaxed text-white/65 sm:text-sm">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid min-h-[616px] grid-rows-[0.42fr_0.58fr] gap-4 rounded-[40px] border border-white/20 bg-[#111] p-4 sm:rounded-[50px] sm:p-5 md:rounded-[60px]">
            <div className="flex items-center justify-center rounded-[30px] border border-dashed border-white/30 bg-white/[0.025] text-center text-xs font-medium uppercase tracking-[0.2em] text-white/25 sm:rounded-[40px]">Image Placeholder</div>
            <div className="rounded-[30px] bg-[#0A0A0A] p-5 sm:rounded-[40px] sm:p-7">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Conversion Overview</p><h4 className="mt-2 text-xl font-black text-[#D7E2EA]">组织转化成果</h4></div>
                <span className="text-[10px] uppercase tracking-widest text-white/30">Project 03</span>
              </div>
              <div className="grid h-[210px] grid-cols-3 items-end gap-4 border-b border-white/20 px-1">
                {project.impact.map((item, impactIndex) => (
                  <div className="flex h-full flex-col justify-end gap-2" key={item}>
                    <span className="text-center text-xs font-black leading-tight text-[#D7E2EA] sm:text-sm">{item}</span>
                    <div className="w-full rounded-t-[18px] border border-white/25 bg-gradient-to-t from-[#52616d] to-[#D7E2EA] shadow-[0_0_28px_rgba(215,226,234,0.12)]" style={{ height: `${[90, 68, 52][impactIndex]}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-[0.46fr_0.54fr]">
          <div className="grid gap-4">
            <div className="relative h-[clamp(180px,18vw,250px)] overflow-hidden rounded-[40px] border border-white/20 sm:rounded-[50px] md:rounded-[60px]">
              <img className="h-full w-full object-cover object-top brightness-[.72] saturate-[.72] contrast-[1.08]" src={`${import.meta.env.BASE_URL}images/project-04-ai-calls.webp`} alt="AI 外呼任务数据面板" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
            </div>
            <div className="relative min-h-[350px] overflow-hidden rounded-[40px] border border-white/20 sm:rounded-[50px] md:rounded-[60px]">
              <img className="absolute inset-0 h-full w-full object-cover brightness-[.7] saturate-[.72]" src={`${import.meta.env.BASE_URL}images/project-04-landscape.webp`} alt="山谷与森林景观" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/68 to-black/28" />
              <div className="relative flex min-h-[350px] flex-col justify-center px-7 py-5 text-[#D7E2EA] sm:px-9">
                {[
                  ['AI 自动监测', '利用 Vibe Coding 建立线索自动拉取机制和自动监测机制'],
                  ['AI 播报', '建立 AI 自动化销售数据播报机制'],
                  ['AI 外呼', '建立 AI 外呼能力，提升线索跟进透彻度'],
                ].map(([title, description], aiIndex) => (
                  <div className="border-b border-white/20 py-4 last:border-b-0" key={title}>
                    <div className="mb-1.5 flex items-baseline gap-3"><span className="text-xs font-bold tracking-widest text-white/50">0{aiIndex + 1}</span><h4 className="text-[clamp(1rem,1.45vw,1.35rem)] font-black leading-tight">{title}</h4></div>
                    <p className="pl-8 text-xs font-light leading-relaxed text-white/65 sm:text-sm">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid min-h-[720px] grid-rows-[300px_auto] gap-4 rounded-[40px] border border-white/20 bg-[#111] p-4 sm:rounded-[50px] sm:p-5 md:rounded-[60px]">
            <div className="relative overflow-hidden rounded-[30px] border border-white/20 bg-[#090909] sm:rounded-[40px]">
              <img className="h-full w-full object-cover object-top brightness-[.52] saturate-[.55] contrast-[1.12]" src={`${import.meta.env.BASE_URL}images/project-04-automation-dashboard.webp`} alt="自动化销售数据看板" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15" />
              <span className="absolute bottom-4 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">Automation Dashboard</span>
            </div>
            <div className="rounded-[30px] bg-[#0A0A0A] p-5 sm:rounded-[40px] sm:p-7">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">AI Growth Overview</p><h4 className="mt-2 text-xl font-black text-[#D7E2EA]">AI 业务增长成果</h4></div>
                <span className="text-[10px] uppercase tracking-widest text-white/30">Project 04</span>
              </div>
              <div className="grid h-[210px] grid-cols-3 items-end gap-4 border-b border-white/20 px-1">
                {project.impact.map((item, impactIndex) => (
                  <div className="flex h-full flex-col justify-end gap-2" key={item}>
                    <span className="text-center text-xs font-black leading-tight text-[#D7E2EA] sm:text-sm">{item}</span>
                    <div className="w-full rounded-t-[18px] border border-white/25 bg-gradient-to-t from-[#52616d] to-[#D7E2EA] shadow-[0_0_28px_rgba(215,226,234,0.12)]" style={{ height: `${[76, 63, 92][impactIndex]}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function StaticProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:rounded-[50px] sm:p-6">
      <ProjectCardBody project={project} index={index} />
    </article>
  )
}

function StackedProjectCard({
  project,
  index,
  progress,
  totalCards,
}: {
  project: Project
  index: number
  progress: MotionValue<number>
  totalCards: number
}) {
  const segment = 1 / totalCards
  const entryStart = Math.max(0, index * segment - segment * 0.56)
  const activeStart = Math.min(0.98, index * segment + 0.02)
  const stackStart = Math.min(0.99, (index + 0.72) * segment)
  const stackEnd = Math.min(1, (index + 1.08) * segment)
  const enterY = index === 0 ? 0 : 560
  const stackY = index === totalCards - 1 ? 0 : -22 * (totalCards - index)
  const stackScale = index === totalCards - 1 ? 1 : 1 - (totalCards - index) * 0.018
  const stackOpacity = index === totalCards - 1 ? 1 : 0.82
  const y = useTransform(progress, [entryStart, activeStart, stackStart, stackEnd], [enterY, 0, 0, stackY])
  const scale = useTransform(progress, [activeStart, stackStart, stackEnd], [1, 1, stackScale])
  const opacity = useTransform(progress, [entryStart, activeStart, stackEnd], [index === 0 ? 1 : 0, 1, stackOpacity])
  const backgroundOpacity = useTransform(progress, [entryStart, activeStart], [index === 0 ? 1 : 0, 1])
  const finalBackgroundLock = useTransform(progress, [stackStart, stackEnd], [0, 1])
  const rotateZ = useTransform(progress, [activeStart, stackEnd], [0, index % 2 === 0 ? -0.45 : 0.45])

  return (
    <motion.article
      className="absolute inset-x-0 top-0 overflow-hidden rounded-[60px] text-[#D7E2EA] shadow-[0_34px_120px_rgba(0,0,0,0.46)] will-change-transform"
      style={{ y, scale, rotateZ, zIndex: index + 2 }}
    >
      <motion.div
        className="absolute inset-0 rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C]"
        style={{ opacity: backgroundOpacity }}
      />
      {index === totalCards - 1 ? (
        <motion.div
          className="absolute inset-0 rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C]"
          style={{ opacity: finalBackgroundLock }}
        />
      ) : null}
      <motion.div className="relative p-8" style={{ opacity }}>
        <ProjectCardBody project={project} index={index} />
      </motion.div>
    </motion.article>
  )
}

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      ref={sectionRef}
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-20 md:pt-28"
      id="projects"
    >
      <FadeIn>
        <h2 className="hero-heading mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
          Project
        </h2>
      </FadeIn>
      <div className="mx-auto grid max-w-7xl gap-8 md:hidden">
        {projects.map((project, index) => (
          <StaticProjectCard project={project} index={index} key={project.title} />
        ))}
      </div>
      <div className="mx-auto hidden max-w-7xl md:block" style={{ height: `${projects.length * 52}vh` }}>
        <div className="sticky top-20 h-[calc(100vh-6rem)] min-h-[720px]">
          {projects.map((project, index) => (
            <StackedProjectCard
              project={project}
              index={index}
              progress={scrollYProgress}
              totalCards={projects.length}
              key={project.title}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactPanel({
  copied,
  onCopy,
}: {
  copied: string
  onCopy: (key: string, value: string) => void
}) {
  return <ProfileCard copied={copied} onCopy={onCopy} />
}

function ContactSection({
  copied,
  onCopy,
}: {
  copied: string
  onCopy: (key: string, value: string) => void
}) {
  return (
    <section className="bg-[#0C0C0C] px-5 pb-20 pt-8 sm:px-8 md:px-10" id="contact">
      <div className="mx-auto grid max-w-7xl gap-12 border-t border-[#D7E2EA]/20 pt-14 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start lg:gap-16">
        <FadeIn>
          <div>
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Available for interview conversation
            </p>
            <h2 className="hero-heading max-w-4xl text-[clamp(3rem,7.2vw,112px)] font-black uppercase leading-[0.92] tracking-tight">
              让销售增长变成可复制系统
            </h2>
            <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div className="rounded-lg border border-[#D7E2EA]/15 p-4" key={metric.label}>
                  <strong className="block text-3xl font-black text-[#D7E2EA]">{metric.value}</strong>
                  <span className="mt-2 block text-sm font-light leading-snug text-[#D7E2EA]/60">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <ContactPanel copied={copied} onCopy={onCopy} />
          <div className="mt-6 grid gap-3 border-t border-[#D7E2EA]/15 pt-6">
            {timeline.map(([date, company, title]) => (
              <div className="grid gap-1 text-[#D7E2EA]" key={`${date}-${company}`}>
                <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/45">{date}</span>
                <strong className="font-medium">{company}</strong>
                <p className="text-sm font-light text-[#D7E2EA]/60">{title}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export default function App() {
  const [copied, setCopied] = useState('')

  const copyToClipboard = (key: string, value: string) => {
    const fallbackCopy = () => {
      const textarea = document.createElement('textarea')
      textarea.value = value
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    fallbackCopy()
    navigator.clipboard?.writeText?.(value).catch(() => undefined)
    setCopied(key)
    window.setTimeout(() => setCopied(''), 1400)
  }

  return (
    <main className="main-wrapper bg-[#0C0C0C] font-kanit">
      <GlassFilter />
      <HeroSection />
      <MarqueeSection />
      <ProjectsSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection copied={copied} onCopy={copyToClipboard} />
    </main>
  )
}
