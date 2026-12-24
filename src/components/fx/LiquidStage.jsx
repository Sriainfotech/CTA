import { useEffect, useRef, useState } from 'react'

const VERTEX = 'attribute vec2 p; varying vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }'

// Two photos melt into each other through flowing noise; the pointer stirs the surface.
const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform sampler2D a, b;
uniform vec2 sa, sb, res, mouse;
uniform float mixv, time, stir;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
vec2 cover(vec2 uv, vec2 img){
  float r = (res.x/res.y) / (img.x/img.y);
  return (uv - .5) * vec2(min(r,1.), min(1./r,1.)) + .5;
}
void main(){
  vec2 uv = v;
  vec2 d = (uv - mouse) * vec2(res.x/res.y, 1.);
  float ripple = exp(-dot(d,d)*18.) * stir;
  uv += normalize(d + 1e-4) * sin(length(d)*38. - time*5.) * ripple * .025;
  float n = noise(uv*3.2 + time*.05);
  float m = smoothstep(0., 1., clamp(mixv*2. - n, 0., 1.));
  float zoom = .94 - .03*sin(time*.12);
  vec2 za = (uv-.5)*zoom + .5;
  vec3 ca = texture2D(a, cover(za + vec2(0., m*.18*n), sa)).rgb;
  vec3 cb = texture2D(b, cover(za - vec2(0., (1.-m)*.18*n), sb)).rgb;
  vec3 c = mix(ca, cb, m);
  c = mix(vec3(dot(c, vec3(.299,.587,.114))), c, .92) * .94;
  gl_FragColor = vec4(c, 1.);
}`

function createStage(host, sources) {
  const canvas = document.createElement('canvas')
  canvas.className = 'absolute inset-0 size-full'
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  const u = Object.fromEntries(['a', 'b', 'sa', 'sb', 'res', 'mouse', 'mixv', 'time', 'stir'].map((n) => [n, gl.getUniformLocation(program, n)]))
  gl.uniform1i(u.a, 0)
  gl.uniform1i(u.b, 1)

  const textures = []
  let from = 0
  let to = 0
  let started = 0
  let frame = 0
  let visible = true
  let stir = 0
  const mouse = [0.5, 0.5]

  const load = (src) =>
    new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => {
        const texture = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
        for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val)
        resolve({ texture, size: [image.width, image.height] })
      }
      image.onerror = reject
      image.src = src
    })

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio, 1.6)
    canvas.width = host.clientWidth * dpr
    canvas.height = host.clientHeight * dpr
    gl.viewport(0, 0, canvas.width, canvas.height)
  }

  const draw = (now) => {
    frame = requestAnimationFrame(draw)
    if (!visible || !textures[from] || !textures[to]) return
    stir *= 0.96
    const progress = Math.min(1, (now - started) / 1700)
    ;[textures[from], textures[to]].forEach((t, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t.texture)
    })
    gl.uniform2fv(u.sa, textures[from].size)
    gl.uniform2fv(u.sb, textures[to].size)
    gl.uniform2f(u.res, canvas.width, canvas.height)
    gl.uniform2f(u.mouse, mouse[0], mouse[1])
    gl.uniform1f(u.mixv, progress)
    gl.uniform1f(u.time, now / 1000)
    gl.uniform1f(u.stir, stir)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const onMove = (e) => {
    const r = canvas.getBoundingClientRect()
    mouse[0] = (e.clientX - r.left) / r.width
    mouse[1] = 1 - (e.clientY - r.top) / r.height
    stir = Math.min(1, stir + 0.12)
  }

  const sizer = new ResizeObserver(resize)
  const watcher = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
  let dead = false

  Promise.all(sources.map(load))
    .then((loaded) => {
      if (dead) return
      textures.push(...loaded)
      host.appendChild(canvas)
      resize()
      sizer.observe(host)
      watcher.observe(host)
      window.addEventListener('pointermove', onMove)
      frame = requestAnimationFrame(draw)
    })
    .catch(() => {}) // the plain image underneath stays visible

  return {
    show(next) {
      if (next === to) return
      from = to
      to = next
      started = performance.now()
    },
    destroy() {
      dead = true
      cancelAnimationFrame(frame)
      sizer.disconnect()
      watcher.disconnect()
      window.removeEventListener('pointermove', onMove)
      canvas.remove()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

export default function LiquidStage({ sources, index }) {
  const host = useRef(null)
  const stage = useRef(null)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (still) return
    stage.current = createStage(host.current, sources)
    return () => stage.current?.destroy()
  }, [sources, still])

  useEffect(() => stage.current?.show(index), [index])

  return (
    <div ref={host} aria-hidden className="absolute inset-0">
      <img src={sources[index]} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
    </div>
  )
}
