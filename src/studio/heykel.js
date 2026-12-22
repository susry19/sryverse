/* Açılış heykeli: mermer → kontur çizgileri.
   Fotoğraf altta <img> olarak hep durur; tuval ancak ilk kare gerçekten
   çizildikten sonra onun yerini alır. WebGL2 yoksa ya da bağlam düşerse resim kalır. */
import { kis } from './kanca.js'

const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`

const FS = `#version 300 es
precision highp float;
uniform sampler2D uResim, uIc, uDis;
uniform vec4 uKutu;      // heykelin tuvaldeki yeri: x, y, en, boy (px)
uniform vec2 uBoy, uFare;
uniform float uP, uT;
out vec4 renk;

// 16 bitlik alan iki kanala bölünmüştür. Kübik B-spline ile okunur: doğrusal ara
// değerin türevi basamaklıdır ve hem ışıkta hem çizgilerde ızgara izi bırakır.
vec4 agirlik(float f) {
  float k = 1. - f;
  return vec4(k * k * k, 3. * f * f * f - 6. * f * f + 4., 3. * k * k * k - 6. * k * k + 4., f * f * f) / 6.;
}
vec4 turev(float f) {
  float a = -.5 * (1. - f) * (1. - f), b = 1.5 * f * f - 2. * f, d = .5 * f * f;
  return vec4(a, b, -a - b - d, d);
}
// x: değer, yz: uv'ye göre eğim (ekran türevi değil; o, 2x2 bloklar hâlinde basamaklanır)
vec3 oku(sampler2D s, vec2 uv) {
  vec2 n = vec2(textureSize(s, 0)), q = clamp(uv, 0., 1.) * n - .5, i = floor(q), f = q - i;
  vec4 wx = agirlik(f.x), wy = agirlik(f.y), dx = turev(f.x), dy = turev(f.y);
  vec3 t = vec3(0.);
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++)
    t += vec3(wx[x] * wy[y], dx[x] * wy[y], wx[x] * dy[y]) * dot(texelFetch(s, ivec2(clamp(i + vec2(x - 1, y - 1), vec2(0.), n - 1.)), 0).rg, vec2(65280., 255.) / 65535.);
  return vec3(t.x * 3. - 1.2, t.yz * 3. * n);
}
float gurultu(vec2 p) {
  return sin(p.x * 3.1 + sin(p.y * 2.3) * 1.4) * .5 + sin(p.y * 4.7 - p.x * 1.9 + sin(p.x * 5.3)) * .3;
}
float cizgi(float v, float w, float kalin) {
  float d = abs(fract(v - .5) - .5);
  return (1. - smoothstep(w * kalin, w * (kalin + 1.1), d)) * (1. - smoothstep(.35, .7, w));
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uBoy.y - gl_FragCoord.y);
  vec2 uv = (px - uKutu.xy) / uKutu.zw;
  vec2 q = (px - uKutu.xy) / uKutu.w;                       // heykel boyu = 1
  bool kutuda = all(greaterThan(uv, vec2(0.))) && all(lessThan(uv, vec2(1.)));
  vec4 r = kutuda ? texture(uResim, uv) : vec4(0.);
  vec3 yuzey = oku(uIc, uv);
  float ic = yuzey.x;
  float dis = oku(uDis, (q + vec2(1.7, .4495)) / vec2(4.007, 1.899)).x;

  // değişim, heykelin başından dalga gibi yayılır
  float uzak = distance(q, vec2(.2, .16)) + gurultu(q * 2.4) * .07;
  float on = uP * 3.1 - .12;
  float g = smoothstep(uzak - .02, uzak + .26, on);
  float kenar = smoothstep(.0, .12, on - uzak + .1) * (1. - smoothstep(.12, .42, on - uzak + .1));

  // ışık: yüzey eğiminden, imleci izler
  vec2 egim = yuzey.yz / uKutu.zw * uKutu.w * .32;
  vec3 n = normalize(vec3(egim, 1.));
  vec2 yon = (uFare - px) / uKutu.w;
  float isik = dot(n, normalize(vec3(yon.x, yon.y, .75)));
  vec3 mermer = pow(r.rgb, vec3(1.12)) * mix(.62, 1.22, smoothstep(.1, 1., isik));

  float vi = -ic * 34., vd = dis * 15. - uT * .05;
  float wi = length(yuzey.yz / uKutu.zw) * 34. * 1.2;
  float ci = cizgi(vi, wi, .35), ci5 = cizgi(vi / 5., wi / 5., .2);
  float cd = cizgi(vd, fwidth(vd), .15) * exp(-dis * 1.15) * smoothstep(0., .02, dis);
  vec3 fildisi = vec3(.93, .90, .83), bronz = vec3(.78, .60, .37);
  float a = r.a;
  vec3 c = mermer * a * (1. - g * .93);
  float cg = a * g * max(ci * .72, ci5);
  c += mix(fildisi, bronz, ci5 * .85) * cg;
  float dg = (1. - a) * g * cd * .62;
  c += mix(bronz, fildisi, .25) * dg;
  c += bronz * kenar * a * .16;
  float al = clamp(a * (1. - g * .35) + cg + dg, 0., 1.);
  renk = vec4(min(c, vec3(al)), al);
}`

const yukle = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })

export function heykelKur(tuval, img, { durgun = false } = {}) {
  let olu = false, gl = null, raf = 0, gorunur = false, hazir = false
  const d = { p: 0, fx: .3, fy: .2, hx: .3, hy: .2, u: null }
  const dus = () => { hazir = false; tuval.classList.remove('hazir'); img.classList.remove('gizli') }
  const kayip = (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; dus() }
  const fare = (e) => { const r = tuval.getBoundingClientRect(); d.hx = (e.clientX - r.left) / r.width; d.hy = (e.clientY - r.top) / r.height; iste() }

  function ciz(t) {
    raf = 0
    if (olu || !hazir) return
    const kr = tuval.getBoundingClientRect(), ir = img.getBoundingClientRect()
    if (kr.width && ir.width) {
      const o = Math.min(window.devicePixelRatio || 1, innerWidth < 820 ? 1.75 : 1.5)
      const w = Math.round(kr.width * o), h = Math.round(kr.height * o)
      if (tuval.width !== w || tuval.height !== h) { tuval.width = w; tuval.height = h }
      gl.viewport(0, 0, w, h)
      d.fx += (d.hx - d.fx) * .06; d.fy += (d.hy - d.fy) * .06
      gl.uniform4f(d.u.uKutu, (ir.left - kr.left) * o, (ir.top - kr.top) * o, ir.width * o, ir.height * o)
      gl.uniform2f(d.u.uBoy, w, h); gl.uniform2f(d.u.uFare, d.fx * w, d.fy * h)
      gl.uniform1f(d.u.uP, d.p); gl.uniform1f(d.u.uT, durgun ? 0 : t / 1000)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!tuval.classList.contains('hazir') && gl.getError() === 0) { tuval.classList.add('hazir'); img.classList.add('gizli') }
    }
    if (gorunur && !durgun) raf = requestAnimationFrame(ciz)
  }
  function iste() { if (!raf && hazir && gorunur && !olu) raf = requestAnimationFrame(ciz) }

  const io = new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; iste() }); io.observe(tuval)
  const ro = new ResizeObserver(() => iste()); ro.observe(tuval)
  tuval.addEventListener('webglcontextlost', kayip)
  addEventListener('pointermove', fare, { passive: true })

  ;(async () => {
    try {
      gl = tuval.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' })
      if (!gl) return
      if (!img.complete) await new Promise((ok, no) => { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', no, { once: true }) })
      const [ic, dis] = await Promise.all([yukle('/studio/alan-ic.png'), yukle('/studio/alan-dis.png')])
      if (olu) return
      const pr = gl.createProgram()
      for (const [tip, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const s = gl.createShader(tip); gl.shaderSource(s, src); gl.compileShader(s)
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
        gl.attachShader(pr, s)
      }
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr))
      gl.useProgram(pr)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
      d.u = Object.fromEntries(['uResim', 'uIc', 'uDis', 'uKutu', 'uBoy', 'uFare', 'uP', 'uT'].map(k => [k, gl.getUniformLocation(pr, k)]))
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
      ;[[img, 'uResim', true], [ic, 'uIc', false], [dis, 'uDis', false]].forEach(([kaynak, ad, yumusak], i) => {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, kaynak)
        if (yumusak) gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, yumusak ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, yumusak ? gl.LINEAR : gl.NEAREST)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        gl.uniform1i(d.u[ad], i)
      })
      hazir = true; iste()
    } catch (e) { console.warn('Heykel sahnesi resimle devam ediyor:', e?.message || e); dus() }
  })()

  return {
    ilerle(p) { d.p = kis(p); iste() },
    birak() { olu = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', fare); tuval.removeEventListener('webglcontextlost', kayip); dus() },
  }
}
