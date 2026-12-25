// WebGL part of the pixel field. One draw call shows all pixels.
const TRAIL = 8

const VERTEX = `
precision highp float;
attribute vec3 aPosA; attribute vec3 aPosB; attribute vec4 aColA; attribute vec4 aColB; attribute vec4 aSeed;
uniform vec2 uView; uniform mat3 uRotA; uniform mat3 uRotB; uniform vec4 uAtA; uniform vec4 uAtB; uniform vec2 uDot;
uniform float uMix; uniform float uFar; uniform float uIntro; uniform float uRatio; uniform float uScan; uniform vec2 uShow;
uniform vec3 uTrail[${TRAIL}]; uniform vec3 uBurst; uniform vec3 uGlow;
varying vec4 vColor;

vec3 seen(vec3 p, mat3 turn, vec4 at) {
  vec3 q = turn * (p - vec3(0., at.w, 0.)) * at.z;
  float near = 1100. / max(300., 1100. - q.z);
  return vec3(at.x + q.x * near, at.y - q.y * near, near);
}
void main() {
  float wait = aSeed.x * .5;
  float t = smoothstep(wait, wait + .5, uMix);
  vec3 a = seen(aPosA, uRotA, uAtA), b = seen(aPosB, uRotB, uAtB);
  vec3 p = mix(a, b, t);
  float flight = 4. * t * (1. - t);
  vec2 way = aSeed.yz * 2. - 1.;
  p.xy += flight * (way * 90. + 46. * vec2(sin(p.y * .011 + aSeed.w * 6.3), cos(p.x * .011 + aSeed.w * 6.3)));

  // The first load: noise becomes the name.
  float land = clamp((uIntro - aSeed.x * .45) / .55, 0., 1.);
  float away = pow(1. - land, 3.);
  p.xy += away * way * vec2(uView.x * .6, uView.y * .7);

  // The pointer pushes pixels away. A click breaks the picture for a moment.
  float glow = 0.;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 d = p.xy - uTrail[i].xy;
    float len = max(length(d), .5), f = uTrail[i].z * (1. - smoothstep(0., 105., len));
    p.xy += d / len * f * (20. + 26. * aSeed.w);
    glow = max(glow, f);
  }
  vec2 d = p.xy - uBurst.xy;
  float hit = uBurst.z * exp(-dot(d, d) / 90000.);
  p.xy += (normalize(d + .01) * 190. * (.4 + aSeed.w) + way * 90.) * hit;

  float line = abs(p.x + p.y * .6 - uScan);
  float lit = (1. - smoothstep(0., 90., line)) * (1. - t);
  vec4 c = mix(aColA, aColB, t);
  c.rgb = mix(c.rgb, uGlow, clamp(max(max(glow * 1.3, hit), max(lit, away)), 0., 1.));
  float shown = mix(uShow.x, uShow.y, t) * (1. - .72 * flight) * mix(1., uFar, min(1., flight * 1.5));
  float depth = clamp(.35 + (p.z - .72) * 1.75, .28, 1.);
  gl_PointSize = c.a <= .01 ? 0. : max(1., mix(uDot.x, uDot.y, t) * c.a * p.z * uRatio);
  gl_Position = c.a <= .01 || shown < .01 ? vec4(3., 3., 0., 1.) : vec4(p.x / uView.x * 2. - 1., 1. - p.y / uView.y * 2., 0., 1.);
  vColor = vec4(c.rgb, shown * mix(depth, 1., step(.995, p.z) * step(p.z, 1.005)));
}`

const FRAGMENT = `
precision mediump float;
varying vec4 vColor;
void main() { gl_FragColor = vec4(vColor.rgb * vColor.a, vColor.a); }`

function compile(gl, kind, source) {
  const shader = gl.createShader(kind)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
  return shader
}

// Pitch, then yaw, as a column-major matrix.
export function rotation(pitch, yaw) {
  const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw)
  return [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]
}

export function createField(canvas, count) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'high-performance' })
  if (!gl) return null
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const uniform = Object.fromEntries(['uView', 'uRotA', 'uRotB', 'uAtA', 'uAtB', 'uDot', 'uMix', 'uFar', 'uIntro', 'uRatio', 'uScan', 'uShow', 'uTrail', 'uBurst', 'uGlow'].map((n) => [n, gl.getUniformLocation(program, n)]))
  const slot = Object.fromEntries(['aPosA', 'aPosB', 'aColA', 'aColB', 'aSeed'].map((n) => [n, gl.getAttribLocation(program, n)]))
  const seeds = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, seeds)
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count * 4 }, Math.random), gl.STATIC_DRAW)
  Object.values(slot).forEach((s) => gl.enableVertexAttribArray(s))
  gl.vertexAttribPointer(slot.aSeed, 4, gl.FLOAT, false, 0, 0)

  const upload = (buffer, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW) }
  const point = (buffer, at, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0) }

  return {
    load(form) { return { pos: gl.createBuffer(), col: gl.createBuffer(), send() { upload(this.pos, form.pos); upload(this.col, form.col) }, free() { gl.deleteBuffer(this.pos); gl.deleteBuffer(this.col) } } },
    resize(width, height, ratio) {
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniform.uView, width, height)
      gl.uniform1f(uniform.uRatio, ratio)
    },
    clear() { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT) },
    draw(a, b, s) {
      this.clear()
      point(a.data.pos, slot.aPosA, 3); point(a.data.col, slot.aColA, 4)
      point(b.data.pos, slot.aPosB, 3); point(b.data.col, slot.aColB, 4)
      gl.uniformMatrix3fv(uniform.uRotA, false, a.turn); gl.uniformMatrix3fv(uniform.uRotB, false, b.turn)
      gl.uniform4fv(uniform.uAtA, a.at); gl.uniform4fv(uniform.uAtB, b.at)
      gl.uniform2f(uniform.uDot, a.dot, b.dot)
      gl.uniform2f(uniform.uShow, a.show, b.show)
      gl.uniform1f(uniform.uMix, s.mix); gl.uniform1f(uniform.uFar, s.far); gl.uniform1f(uniform.uIntro, s.intro)
      gl.uniform1f(uniform.uScan, s.scan)
      gl.uniform3fv(uniform.uTrail, s.trail); gl.uniform3fv(uniform.uBurst, s.burst); gl.uniform3fv(uniform.uGlow, s.glow)
      gl.drawArrays(gl.POINTS, 0, count)
    },
    destroy() { gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
}
export const TRAIL_LENGTH = TRAIL
