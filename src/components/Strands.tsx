import { useEffect, useRef } from 'react'
import { Color, Mesh, Program, Renderer, Triangle } from 'ogl'

type StrandsProps = { colors?: string[]; count?: number; speed?: number; className?: string }

const vertex = `#version 300 es
in vec2 position;
void main(){gl_Position=vec4(position,0.,1.);}`

const fragment = `#version 300 es
precision highp float;
uniform float uTime; uniform vec2 uResolution; uniform vec2 uPointer;
uniform vec3 uColors[4]; uniform float uCount; uniform float uSpeed;
out vec4 fragColor;
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uResolution)/uResolution.y;
  uv-=uPointer*.085;
  vec3 col=vec3(0.); float alpha=0.;
  for(int i=0;i<6;i++){
    if(float(i)>=uCount) break;
    float fi=float(i); float t=uTime*uSpeed;
    float wave=sin(uv.x*(3.1+fi*.22)+t*(.75+fi*.13)+fi*1.8)*.105;
    wave+=sin(uv.x*7.2-t*.44+fi)*.025;
    float y=wave+(fi-(uCount-1.)*.5)*.085;
    float d=abs(uv.y-y);
    float core=exp(-d*d*3400.); float glow=exp(-d*d*115.);
    vec3 c=uColors[i%4]; col+=c*(core*1.5+glow*.5); alpha+=core+glow*.32;
  }
  float edge=smoothstep(.72,.22,abs(uv.x));
  col*=edge; alpha*=edge;
  fragColor=vec4(col,min(alpha,.9));
}`

export default function Strands({ colors = ['#ff8a3d', '#8b5cf6', '#22d3ee'], count = 3, speed = 0.5, className = '' }: StrandsProps) {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!host.current) return
    const renderer = new Renderer({ alpha: true, dpr: Math.min(devicePixelRatio, 2) })
    const gl = renderer.gl
    gl.canvas.className = 'strands-canvas'
    host.current.appendChild(gl.canvas)
    const palette = Array.from({ length: 4 }, (_, i) => new Color(colors[i % colors.length]))
    const program = new Program(gl, { vertex, fragment, transparent: true, uniforms: {
      uTime: { value: 0 }, uResolution: { value: [1, 1] }, uPointer: { value: [0, 0] },
      uColors: { value: palette }, uCount: { value: Math.min(count, 6) }, uSpeed: { value: speed },
    } })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })
    let frame = 0; let targetX = 0; let targetY = 0; let x = 0; let y = 0
    const resize = () => { const r = host.current!.getBoundingClientRect(); renderer.setSize(r.width, r.height); program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height] }
    const move = (e: PointerEvent) => { targetX = (e.clientX / innerWidth - .5) * 2; targetY = -(e.clientY / innerHeight - .5) * 2 }
    const leave = () => { targetX = 0; targetY = 0 }
    const draw = (time: number) => { x += (targetX-x)*.035; y += (targetY-y)*.035; program.uniforms.uPointer.value=[x,y]; program.uniforms.uTime.value=time*.001; renderer.render({scene:mesh}); frame=requestAnimationFrame(draw) }
    resize(); addEventListener('resize', resize); host.current.addEventListener('pointermove', move); host.current.addEventListener('pointerleave', leave); frame=requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize); host.current?.removeEventListener('pointermove', move); host.current?.removeEventListener('pointerleave', leave); gl.canvas.remove() }
  }, [colors.join(','), count, speed])
  return <div ref={host} className={`strands ${className}`} aria-hidden="true" />
}
