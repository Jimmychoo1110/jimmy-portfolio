import { useEffect, useRef } from 'react'

type LightningProps = {
  hue?: number
  xOffset?: number
  speed?: number
  intensity?: number
  size?: number
}

export default function Lightning({ hue = 230, xOffset = 0, speed = 1, intensity = 1, size = 1 }: LightningProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false })
    if (!gl) return () => window.removeEventListener('resize', resizeCanvas)

    const vertexSource = `attribute vec2 aPosition;void main(){gl_Position=vec4(aPosition,0.0,1.0);}`
    const fragmentSource = `
      precision mediump float;
      uniform vec2 iResolution; uniform float iTime; uniform float uHue;
      uniform float uXOffset; uniform float uSpeed; uniform float uIntensity; uniform float uSize;
      uniform vec2 uMouse; uniform float uMouseActive;
      #define OCTAVE_COUNT 10
      vec3 hsv2rgb(vec3 c){vec3 rgb=clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0);return c.z*mix(vec3(1.0),rgb,c.y);}
      float hash11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
      float hash12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
      mat2 rotate2d(float theta){float c=cos(theta),s=sin(theta);return mat2(c,-s,s,c);}
      float noise(vec2 p){vec2 ip=floor(p),fp=fract(p);float a=hash12(ip),b=hash12(ip+vec2(1.0,0.0)),c=hash12(ip+vec2(0.0,1.0)),d=hash12(ip+vec2(1.0,1.0));vec2 t=smoothstep(0.0,1.0,fp);return mix(mix(a,b,t.x),mix(c,d,t.x),t.y);}
      float fbm(vec2 p){float value=0.0,amplitude=.5;for(int i=0;i<OCTAVE_COUNT;++i){value+=amplitude*noise(p);p*=rotate2d(.45);p*=2.0;amplitude*=.5;}return value;}
      void main(){vec2 screen=gl_FragCoord.xy/iResolution.xy;vec2 p=screen*2.0-1.0;p.x*=iResolution.x/iResolution.y;vec2 uv=p;uv.x+=uXOffset;vec2 mouse=uMouse*2.0-1.0;mouse.x*=iResolution.x/iResolution.y;float verticalDistance=uv.y-mouse.y;float magneticRange=exp(-verticalDistance*verticalDistance*6.20);float horizontalReach=smoothstep(1.58,.12,abs(mouse.x));float magnet=magneticRange*horizontalReach*uMouseActive;float curvedPull=mouse.x*magnet*1.296;curvedPull*=.92+.08*sin(verticalDistance*12.0+iTime*.7);uv.x-=curvedPull;uv+=2.0*fbm(uv*uSize+.8*iTime*uSpeed)-1.0;float dist=max(abs(uv.x),.0015);float spark=mix(0.0,.026,hash11(iTime*uSpeed));vec3 col=vec3(1.0)*pow(spark/dist,1.18)*uIntensity;float a=clamp(max(col.r,max(col.g,col.b)),0.0,1.0);gl_FragColor=vec4(col,a);}`
    const compile = (source: string, type: number) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source); gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null }
      return shader
    }
    const vertex = compile(vertexSource, gl.VERTEX_SHADER)
    const fragment = compile(fragmentSource, gl.FRAGMENT_SHADER)
    if (!vertex || !fragment) return () => window.removeEventListener('resize', resizeCanvas)
    const program = gl.createProgram()
    if (!program) return () => window.removeEventListener('resize', resizeCanvas)
    gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program); gl.useProgram(program)
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'aPosition'); gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0)
    const resolution = gl.getUniformLocation(program,'iResolution'), time = gl.getUniformLocation(program,'iTime')
    const hueLocation=gl.getUniformLocation(program,'uHue'),offsetLocation=gl.getUniformLocation(program,'uXOffset'),speedLocation=gl.getUniformLocation(program,'uSpeed'),intensityLocation=gl.getUniformLocation(program,'uIntensity'),sizeLocation=gl.getUniformLocation(program,'uSize'),mouseLocation=gl.getUniformLocation(program,'uMouse'),mouseActiveLocation=gl.getUniformLocation(program,'uMouseActive')
    const mouse={x:.5,y:.5,active:0},smooth={x:.5,y:.5,active:0}
    const handlePointer=(event:PointerEvent)=>{const rect=canvas.getBoundingClientRect();mouse.x=(event.clientX-rect.left)/rect.width;mouse.y=1-(event.clientY-rect.top)/rect.height;mouse.active=event.clientX>=rect.left&&event.clientX<=rect.right&&event.clientY>=rect.top&&event.clientY<=rect.bottom?1:0}
    const handleLeave=()=>{mouse.active=0}
    window.addEventListener('pointermove',handlePointer,{passive:true});window.addEventListener('pointerleave',handleLeave)
    const started = performance.now(); let frame=0
    const render=()=>{resizeCanvas();smooth.x+=(mouse.x-smooth.x)*.08;smooth.y+=(mouse.y-smooth.y)*.08;smooth.active+=(mouse.active-smooth.active)*.06;gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(resolution,canvas.width,canvas.height);gl.uniform1f(time,(performance.now()-started)/1000);gl.uniform1f(hueLocation,hue);gl.uniform1f(offsetLocation,xOffset);gl.uniform1f(speedLocation,speed);gl.uniform1f(intensityLocation,intensity);gl.uniform1f(sizeLocation,size);gl.uniform2f(mouseLocation,smooth.x,smooth.y);gl.uniform1f(mouseActiveLocation,smooth.active);gl.drawArrays(gl.TRIANGLES,0,6);frame=requestAnimationFrame(render)}
    frame=requestAnimationFrame(render)
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resizeCanvas);window.removeEventListener('pointermove',handlePointer);window.removeEventListener('pointerleave',handleLeave);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment)}
  },[hue,xOffset,speed,intensity,size])

  return <canvas ref={canvasRef} className="lightning-container" aria-hidden="true" />
}
