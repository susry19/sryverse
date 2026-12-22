/* Açılış heykeli: mermer → tel kafes → nokta bulutu.
   Ağın her düğümü heykelin kendi yükseklik alanından (alan-ic.png) okunur; süs değil, yüzeyin ölçümüdür.
   Fotoğraf altta <img> olarak hep durur; tuval ancak ilk kare gerçekten çizildikten
   sonra onun yerini alır. WebGL2 yoksa ya da bağlam düşerse resim kalır. */
import { kis, ara } from './kanca.js'

const SUT = 150, SAT = 246          // nokta bulutu
const KS = 50, KT = 82              // tel kafes

/* Değişimin cephesi: heykelin sağ omzundan başlar, en son yüze varır. */
const CEPHE = `
float gurultu(vec2 p) {
  return sin(p.x * 3.1 + sin(p.y * 2.3) * 1.4) * .5 + sin(p.y * 4.7 - p.x * 1.9 + sin(p.x * 5.3)) * .3;
}
float cephe(vec2 q) { return .2 + uP * .82 - distance(q, vec2(.68, .5)) - gurultu(q * 3.1) * .045; }`

const DORTGEN = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`

const MERMER = `#version 300 es
precision highp float;
uniform sampler2D uResim, uIc;
uniform vec4 uKutu;      // heykelin tuvaldeki yeri: x, y, en, boy (px)
uniform vec2 uBoy, uFare;
uniform float uP;
out vec4 renk;
${CEPHE}
// 16 bitlik alan iki kanala bölünmüştür. Kübik B-spline ile okunur: doğrusal ara
// değerin türevi basamaklıdır ve ışıkta ızgara izi bırakır.
vec4 agirlik(float f) {
  float k = 1. - f;
  return vec4(k * k * k, 3. * f * f * f - 6. * f * f + 4., 3. * k * k * k - 6. * k * k + 4., f * f * f) / 6.;
}
vec4 turev(float f) {
  float a = -.5 * (1. - f) * (1. - f), b = 1.5 * f * f - 2. * f, d = .5 * f * f;
  return vec4(a, b, -a - b - d, d);
}
vec2 egimOku(vec2 uv) {
  vec2 n = vec2(textureSize(uIc, 0)), q = clamp(uv, 0., 1.) * n - .5, i = floor(q), f = q - i;
  vec4 wx = agirlik(f.x), wy = agirlik(f.y), dx = turev(f.x), dy = turev(f.y);
  vec2 t = vec2(0.);
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++)
    t += vec2(dx[x] * wy[y], wx[x] * dy[y]) * dot(texelFetch(uIc, ivec2(clamp(i + vec2(x - 1, y - 1), vec2(0.), n - 1.)), 0).rg, vec2(65280., 255.) / 65535.);
  return t * 3. * n;
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uBoy.y - gl_FragCoord.y), uv = (px - uKutu.xy) / uKutu.zw;
  if (any(lessThan(uv, vec2(0.))) || any(greaterThan(uv, vec2(1.)))) { renk = vec4(0.); return; }
  vec4 r = texture(uResim, uv);
  float c = cephe((px - uKutu.xy) / uKutu.w), g = smoothstep(-.03, .09, c);
  // ışık: yüzey eğiminden, imleci izler
  vec3 n = normalize(vec3(egimOku(uv) / uKutu.zw * uKutu.w * .32, 1.));
  float isik = dot(n, normalize(vec3((uFare - px) / uKutu.w, .75)));
  vec3 mermer = pow(r.rgb, vec3(1.12)) * mix(.62, 1.22, smoothstep(.1, 1., isik));
  vec3 golge = vec3(.035, .07, .055) + mermer * .05;
  vec3 o = mix(mermer, golge, g) + vec3(.78, .6, .37) * smoothstep(-.05, .0, c) * (1. - smoothstep(.0, .06, c)) * .3;
  float al = r.a * mix(1., .8, g);
  renk = vec4(min(o, vec3(1.)) * al, al);
}`

/* Düğüm: ızgaradaki yer + alandaki yükseklik → perspektifte hafifçe dönen bir yüzey. */
const DUGUM = `#version 300 es
precision highp float;
uniform sampler2D uResim, uIc;
uniform vec4 uKutu; uniform vec2 uBoy, uFare, uIzgara; uniform float uP, uT, uNokta;
out vec4 vRenk;
${CEPHE}
float yukseklik(vec2 uv) {
  vec2 n = vec2(textureSize(uIc, 0)), q = uv * n - .5, i = floor(q), f = q - i; float t = 0.;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++)
    t += (x == 1 ? f.x : 1. - f.x) * (y == 1 ? f.y : 1. - f.y) * dot(texelFetch(uIc, ivec2(clamp(i + vec2(x, y), vec2(0.), n - 1.)), 0).rg, vec2(65280., 255.) / 65535.);
  return 1.2 - t * 3.;
}
float rast(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() {
  float sut = mod(float(gl_VertexID), uIzgara.x), sat = floor(float(gl_VertexID) / uIzgara.x);
  vec2 uv = (vec2(sut + .5 * mod(sat, 2.), sat) + .5) / uIzgara;
  vec4 r = textureLod(uResim, uv, 2.);
  vec2 q = uv * uKutu.zw / uKutu.w;
  float c = cephe(q), g = smoothstep(-.02, .1, c), z = yukseklik(uv), h = rast(float(gl_VertexID));
  float isik = dot(r.rgb, vec3(.3, .55, .15));
  // çözülme: kenardaki düğümler veri satırları boyunca sağa akar
  float ak = uNokta * smoothstep(.16, .85, c) * step(.62, rast(sat * 3.7)) * h;
  vec3 k = vec3(q.x - .32, q.y, (z - .35) * .34 * g);
  float a = (uFare.x / uBoy.x - .5) * .3 * g + uP * .16 * g, ca = cos(a), sa = sin(a);
  vec3 d = vec3(k.x * ca + k.z * sa, k.y - k.z * .1, k.z * ca - k.x * sa);
  d.x += ak * (.42 + .08 * sin(uT * .35 + h * 6.));
  float per = 1. / (1. - d.z * .22);
  vec2 px = uKutu.xy + (vec2(d.x, (d.y - .5) * mix(1., per, g) + .5) + vec2(.32, 0.)) * uKutu.w;
  gl_Position = vec4(px / uBoy * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
  float boy = uKutu.w / uIzgara.y;
  gl_PointSize = max(1.2, boy * (.2 + .52 * isik) * per * (h > .965 ? 1.7 : 1.));
  vec3 ton = mix(vec3(.93, .9, .83), vec3(.79, .62, .4), uNokta > .5 ? step(.93, h) : .55);
  float kafes = smoothstep(-.03, .04, c) * (1. - .62 * smoothstep(.2, .6, c)) * (.2 + isik * .5);
  float al = step(.55, r.a) * (uNokta > .5 ? smoothstep(.0, .16, c) * (.25 + isik * .95) * (1. - ak * .75) : kafes);
  vRenk = vec4(ton, 1.) * min(al, 1.);
}`
const NOKTA = `#version 300 es
precision highp float; in vec4 vRenk; out vec4 renk; uniform float uNokta;
void main() {
  float a = uNokta > .5 ? 1. - smoothstep(.36, .5, length(gl_PointCoord - .5)) : 1.;
  renk = vRenk * a;
}`

const yukle = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })

function program(gl, vs, fs) {
  const pr = gl.createProgram()
  for (const [tip, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(tip); gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    gl.attachShader(pr, s)
  }
  gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr)
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr))
  const u = {}; for (let i = 0, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i < n; i++) { const { name } = gl.getActiveUniform(pr, i); u[name] = gl.getUniformLocation(pr, name) }
  return { pr, u }
}
/* Üçgen ağın kenarları; tek satırlar yarım hücre kaymıştır */
function kenarlar() {
  const l = []
  for (let y = 0; y < KT; y++) for (let x = 0; x < KS; x++) {
    const i = y * KS + x, o = y % 2
    if (x < KS - 1) l.push(i, i + 1)
    if (y < KT - 1) { if (x - 1 + o >= 0) l.push(i, i + KS - 1 + o); if (x + o < KS) l.push(i, i + KS + o) }
  }
  return new Uint16Array(l)
}

export function heykelKur(tuval, img, { durgun = false } = {}) {
  let olu = false, gl = null, raf = 0, gorunur = false, hazir = false, mermer, dugum, kenar = 0, t0 = 0
  const d = { p: .1, fx: .3, fy: .2, hx: .3, hy: .2 }
  const dus = () => { hazir = false; tuval.classList.remove('hazir'); img.classList.remove('gizli') }
  const kayip = (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; dus() }
  const fare = (e) => { const r = tuval.getBoundingClientRect(); d.hx = (e.clientX - r.left) / r.width; d.hy = (e.clientY - r.top) / r.height; iste() }

  function ciz(t) {
    raf = 0
    if (olu || !hazir) return
    const kr = tuval.getBoundingClientRect(), ir = img.getBoundingClientRect()
    if (kr.width && ir.width) {
      const o = Math.min(window.devicePixelRatio || 1, innerWidth < 820 ? 2 : 1.6)
      const w = Math.round(kr.width * o), h = Math.round(kr.height * o)
      if (tuval.width !== w || tuval.height !== h) { tuval.width = w; tuval.height = h }
      gl.viewport(0, 0, w, h)
      d.fx += (d.hx - d.fx) * .06; d.fy += (d.hy - d.fy) * .06; t0 ||= t
      // ilk karede heykel fotoğrafla aynıdır; ağ sonra belirir
      const p = d.p - (durgun ? 0 : 1 - ara((t - t0) / 1800, 0, 1)) * .32
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      const ortak = ({ pr, u }) => {
        gl.useProgram(pr)
        gl.uniform4f(u.uKutu, (ir.left - kr.left) * o, (ir.top - kr.top) * o, ir.width * o, ir.height * o)
        gl.uniform2f(u.uBoy, w, h); gl.uniform2f(u.uFare, d.fx * w, d.fy * h); gl.uniform1f(u.uP, p)
        gl.uniform1i(u.uResim, 0); gl.uniform1i(u.uIc, 1)
      }
      ortak(mermer); gl.enableVertexAttribArray(0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(0)
      ortak(dugum); gl.uniform1f(dugum.u.uT, durgun ? 0 : t / 1000)
      gl.uniform1f(dugum.u.uNokta, 0); gl.uniform2f(dugum.u.uIzgara, KS, KT); gl.drawElements(gl.LINES, kenar, gl.UNSIGNED_SHORT, 0)
      gl.uniform1f(dugum.u.uNokta, 1); gl.uniform2f(dugum.u.uIzgara, SUT, SAT); gl.drawArrays(gl.POINTS, 0, SUT * SAT)
      if (!tuval.classList.contains('hazir') && gl.getError() === 0) { tuval.classList.add('hazir'); img.classList.add('gizli') }
    }
    if (gorunur && !durgun) raf = requestAnimationFrame(ciz)
  }
  function iste() { if (!raf && hazir && gorunur && !olu) raf = requestAnimationFrame(ciz) }

  const io = new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; iste() }); io.observe(tuval)
  const ro = new ResizeObserver(() => iste()); ro.observe(tuval)
  tuval.addEventListener('webglcontextlost', kayip)
  if (!durgun) addEventListener('pointermove', fare, { passive: true })

  ;(async () => {
    try {
      gl = tuval.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'low-power' })
      if (!gl) return
      if (!img.complete) await new Promise((ok, no) => { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', no, { once: true }) })
      const ic = await yukle('/studio/alan-ic.png')
      if (olu) return
      mermer = program(gl, DORTGEN, MERMER); dugum = program(gl, DUGUM, NOKTA)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
      const k = kenarlar(); kenar = k.length; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, k, gl.STATIC_DRAW)
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
      ;[[img, true], [ic, false]].forEach(([kaynak, yumusak], i) => {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, kaynak)
        if (yumusak) gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, yumusak ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, yumusak ? gl.LINEAR : gl.NEAREST)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      })
      hazir = true; iste()
    } catch (e) { console.warn('Heykel sahnesi resimle devam ediyor:', e?.message || e); dus() }
  })()

  return {
    ilerle(p) { d.p = kis(p); iste() },
    birak() { olu = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', fare); tuval.removeEventListener('webglcontextlost', kayip); dus() },
  }
}
