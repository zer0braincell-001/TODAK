// TODAK: semua gambar game, ditulis dengan pxl.
// Ikan digambar prosedural dari atas: satu fungsi bentuk, 16 arah, beberapa frame renang.
pal({
  k: "#10203f", w: "#ffffff",
  n: "#1c3f8f", b: "#2f6fd6", c: "#78bcff", s: "#c4def2",          // todak
  y: "#ffd23f", Y: "#f08a24", e: "#a3482a", E: "#fff0b8",          // emas, buntal
  R: "#8e1c42", r: "#e0364c", o: "#ff8458",                        // piranha, hati
  V: "#3d2280", v: "#6c40ba", l: "#ab84f5",                        // cumi
  P: "#c23f98", p: "#ff85c4", q: "#ffd6ee",                        // ubur-ubur
  G: "#2a3352", g: "#46557b", h: "#7186b0", H: "#b3c4de",          // hiu
  M: "#14705a", m: "#2fa866", a: "#8fdc6b",                        // lamun
  z: "#2b2f6e", Z: "#5a58b8", t: "#5ff2e0", B: "#4f2c2a", x: "#7d4a38", X: "#ad7650",  // laut dalam, bangkai kapal
  j: "#2e2036", J: "#5a3b55", i: "#8f6478", d: "#0f3340", D: "#1d5f68", f: "#46989a",  // sungut, belut
  A: "#efe3c8", C: "#bda585", F: "#7a6552", I: "#4a1a30", L: "#963644", N: "#d9705a", O: "#c4ff66", Q: "#5f9e2a",  // tulang, daging mutan, cahaya palung
  S: "#33183a", T: "#6b2d58", U: "#aa5a78", W: "#141d2c", u: "#2a4152",
  7: "#e8d6a8", 0: "#0c4a6b", 1: "#136a86", 2: "#229aa3", 3: "#49bfb1", 4: "#7fd8bc", 5: "#b9ecca", 6: "#e4f8d8", // air + pasir
})
const TAU = Math.PI * 2, abs = Math.abs, sin = Math.sin, cos = Math.cos, sqrt = Math.sqrt
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
const two = (n) => String(n).padStart(2, "0")

// --- mesin ikan ------------------------------------------------------------
// mat(u, v, f, lit): u maju ke kepala, v ke samping. lit(s) = -1..1 terang dari kiri atas.
function ikan(name, R, nf, mat, nyala, dirs = 16) {
  const names = [], glows = []
  for (let d = 0; d < dirs; d++) for (let f = 0; f < nf; f++) {
    const A = d / dirs * TAU, ca = cos(A), sa = sin(A), n = `_${name}_${two(d)}_${f}`
    const lit = (s) => s * (sa * 0.6 - ca * 0.8)
    names.push(n)
    sprite(n, { w: R * 2, h: R * 2, outline: "k" }, (c) => {
      for (let y = 0; y < R * 2; y++) for (let x = 0; x < R * 2; x++) {
        const dx = x + 0.5 - R, dy = y + 0.5 - R
        const key = mat(dx * ca + dy * sa, -dx * sa + dy * ca, f, lit)
        if (key) c.px(x, y, key)
      }
    })
  }
  sheet(name, names, { cols: nf, pad: 0 })
  if (!nyala) return
  for (let d = 0; d < dirs; d++) for (let f = 0; f < nf; f++) {
    const A = d / dirs * TAU, ca = cos(A), sa = sin(A), n = `_${name}_n_${two(d)}_${f}`, lit = (s) => s * (sa * 0.6 - ca * 0.8)
    glows.push(n)
    sprite(n, { w: R * 2 + 2, h: R * 2 + 2 }, (c) => {
      for (let y = 0; y < R * 2; y++) for (let x = 0; x < R * 2; x++) {
        const dx = x + 0.5 - R, dy = y + 0.5 - R, key = mat(dx * ca + dy * sa, -dx * sa + dy * ca, f, lit)
        if (key && nyala.includes(key)) c.px(x + 1, y + 1, key)
      }
    })
  }
  sheet(name + "_nyala", glows, { cols: nf, pad: 0 })
}
const tone = (t, dark, mid, light) => t > 0.3 ? light : t < -0.42 ? dark : mid

// --- todak (pemain): frame 0-3 renang, 4 = melesat --------------------------
ikan("todak", 23, 5, (u, v, f, lit) => {
  const dash = f === 4
  v -= (dash ? 0 : 2.8) * sin(f / 4 * TAU - u * 0.17) * clamp((7 - u) / 20, 0, 1) ** 1.3
  const a = abs(v)
  if (u > 7.5 && u < 21.5 && a < 0.62 + (21.5 - u) * 0.07) return u > 17 ? "w" : v < 0 ? "w" : "s"
  const W = u > 2 ? 4.4 * sqrt(Math.max(0, 1 - ((u - 2) / 8.2) ** 2)) : 4.4 - 3.4 * clamp((2 - u) / 14, 0, 1) ** 1.25
  if (u > -13 && u < 10 && a < W) {
    if (u > 5 && u < 7.4 && a > W - 1.6) return u > 6.2 ? "k" : "w"
    if (a < 0.75 && u > -4 && u < 4.5) return "n"
    if (a > W - 1.1 && u < 4) return lit(v / W) > 0 ? "s" : "b"
    return tone(lit(v / W), "n", "b", "c")
  }
  if (dash) { if (a > 2.5 && a < 6.5 && abs(u - (1 - (a - 2.5) * 2)) < 1.6) return a > 5 ? "Y" : "y" }
  else if (a > 3 && a < 9.5 && abs(u - (3.6 - (a - 3) * 0.85)) < 2 - (a - 3) * 0.16) return u < 3.2 - (a - 3) * 0.95 ? "Y" : "y"
  if (u < -8 && a < 8 && abs(u - (-13 - a * 0.72)) < 1.9 - a * 0.13) return a > 5.5 ? "y" : tone(lit(v / 6), "n", "b", "c")
})

// --- piranha: 0-3 renang, 4 = menerkam --------------------------------------
ikan("piranha", 14, 5, (u, v, f, lit) => {
  const bite = f === 4, open = bite ? 1.15 : f % 2 ? 0.55 : 0.3
  const head = v
  v -= (bite ? 0.4 : 1.9) * sin(f / 4 * TAU - u * 0.3) * clamp((3 - u) / 12, 0, 1)
  const a = abs(v)
  const W = u > 1 ? 5.4 * sqrt(Math.max(0, 1 - ((u - 1) / 9) ** 2)) : 5.4 - 4.2 * clamp((1 - u) / 8.5, 0, 1) ** 1.3
  if (u > -8 && a < W) {
    const m = (u - 4.2) * open - abs(head)
    if (u > 4.2 && m > 0) return m < 1.1 && (Math.floor(u) & 1) ? "w" : bite ? "R" : "k"
    if (u > 6.6) return "w"
    if (u > 1.4 && u < 4 && a > W - 2.4 && a < W - 0.4) return u > 2.6 ? "k" : "y"
    if (a < 0.8 && u < 2) return "R"
    return tone(lit(v / W), "R", "r", "o")
  }
  if (a > 4 && a < 8.5 && abs(u - (0 - (a - 4) * 0.9)) < 1.5) return "o"
  if (u <= -7 && u > -12.5 && a < 0.8 + (-7 - u) * 0.95 && !(u < -10.5 && a < 1.2)) return u < -10 ? "o" : "r"
}, "yw")

// --- cumi: tentakel di depan, 0-3 renang, 4 = menyembur ----------------------
ikan("cumi", 18, 5, (u, v, f, lit) => {
  const spit = f === 4, a = abs(v), sq = spit ? 1.25 : 1 + 0.1 * sin(f / 4 * TAU)
  if (u > 5) {
    const t = (u - 5) / 10
    for (const o of [-3.4, -1.2, 1.2, 3.4]) {
      const cx = o * (1 + t * (spit ? 1.5 : 0.35)) + sin(f / 4 * TAU + u * 0.6 + o) * t * 1.3
      const len = abs(o) > 2 ? 16.5 : 13
      if (u < len && abs(v - cx) < (u > len - 2.5 && abs(o) > 2 ? 1.5 : 0.85)) return u > len - 2.5 ? "p" : "l"
    }
  }
  if (u > 1.5 && u < 6.5 && a < 4.4) {
    if (a > 2.2 && u > 2.4 && u < 5.4) return u > 3.6 && a > 3 ? "k" : "w"
    return tone(lit(v / 4.4), "V", "v", "l")
  }
  const W = (u > -6 ? 5 : 5 * clamp((u + 16) / 10, 0, 1)) * sq
  if (u <= 1.5 && u > -16 && a < W) {
    if ((Math.floor(u + 30) % 4 === 0) && a < W - 1.6 && a > 0.8) return "P"
    return tone(lit(v / W), "V", "v", "l")
  }
  if (u > -15 && u < -6 && a < W + (u + 15) * 0.55 * (1 - clamp((u + 8) / 2, 0, 1))) return "l"
}, "pPw")

// --- buntal: 0-3 tenang, 4-5 mengembang --------------------------------------
ikan("buntal", 19, 6, (u, v, f, lit) => {
  const a = abs(v)
  if (f >= 4) {
    const r = sqrt(u * u + v * v), th = Math.atan2(v, u), k = 16
    const R0 = f === 4 ? 11.2 : 12
    const tri = abs(((th / TAU * k + 100) % 1) - 0.5) * 2
    if (r < R0) {
      if (u > 5 && u < 8.6 && a > 3.6 && a < 7) return u > 6.6 && a < 5.8 ? "k" : "w"
      if (u > 9.4 && a < 1.6) return "e"
      if (r > R0 - 2.2) return lit(v / R0) - u * 0.01 > 0 ? "E" : "Y"
      const g1 = Math.floor((u + 40) / 4), g2 = Math.floor((v + 40 + (g1 & 1) * 2) / 4)
      if (u < 4 && ((u + 40) % 4) < 2 && ((v + 40 + (g1 & 1) * 2) % 4) < 2) return "e"
      return tone(lit(v / R0), "Y", "y", "E")
    }
    if (r < R0 + 5.5 * (tri - 0.35)) return r > R0 + 2 ? "w" : "e"
    return
  }
  const flap = sin(f / 4 * TAU)
  const vv = v - 1.4 * sin(f / 4 * TAU - u * 0.3) * clamp((-2 - u) / 8, 0, 1)
  const W = u > -7 && u < 8 ? 5.8 * sqrt(Math.max(0, 1 - ((u - 1) / 8) ** 2)) : 0
  if (abs(vv) < W) {
    if (u > 2.4 && u < 5.6 && a > W - 2.6) return u > 4 ? "k" : "w"
    if (u > 7.6 && a < 1.6) return "e"
    if (u < 2 && abs(vv) < W - 1.4 && (Math.floor(u + 40) % 4) < 2 && (Math.floor(vv + 41) % 4) < 2) return "e"
    return tone(lit(vv / W), "Y", "y", "E")
  }
  if (a > 4.6 && a < 9 + flap && abs(u - (0 - (a - 5) * 0.5 - flap)) < 1.7) return "o"
  if (u <= -6 && u > -11.5 && abs(vv) < 1 + (-6 - u) * 0.55) return u < -9.5 ? "Y" : "o"
}, "wE")

// --- hiu martil (bos) --------------------------------------------------------
const martil = (u, v, f, lit) => {
  const hv = v
  v -= 6.5 * sin(f / 6 * TAU - u * 0.075) * clamp((14 - u) / 50, 0, 1) ** 1.25
  const a = abs(v), ha = abs(hv)
  const hc = 30 - ha * ha * 0.018, ht = 4.2 - ha * 0.07
  if (ha < 17 && abs(u - hc) < ht) {
    if (ha > 14) return u > hc - 1.4 && u < hc + 1.6 ? "y" : "G"
    if (u > hc + ht - 1.3) return "H"
    if (u > hc + ht - 2.6 && (Math.floor(ha) % 4) === 2) return "G"
    return tone(lit(hv / 15) + (u - hc) * 0.05, "g", "h", "H")
  }
  const W = u > 6 ? 5.4 + 4.2 * clamp((27 - u) / 21, 0, 1) ** 0.8 : 9.6 - 7.6 * clamp((6 - u) / 36, 0, 1) ** 1.15
  if (u > -31 && u < 28 && a < W) {
    if ((abs(u - 19) < 0.6 || abs(u - 16.5) < 0.6 || abs(u - 14) < 0.6) && a > W - 4 && a < W - 0.8) return "G"
    if (u > -4 && u < 10 && a < 0.6 + (10 - u) * 0.12) return a < 0.7 ? "G" : "g"
    if (a > W - 1.6) return lit(v / W) > 0 ? "H" : "G"
    // bekas luka
    if (abs((u - 2) * 0.7 + (v - 5)) < 0.8 && u > -2 && u < 5) return "q"
    return tone(lit(v / W), "g", "h", "H")
  }
  if (a > 7 && a < 25 && abs(u - (11 - (a - 7) * 0.95)) < 5.4 - (a - 7) * 0.26) return u < 7.2 - (a - 7) * 0.95 ? "G" : a > 21 ? "G" : "g"
  if (a > 3 && a < 10 && abs(u - (-12 - (a - 4) * 0.9)) < 2.6 - (a - 4) * 0.3) return "g"
  if (u < -24 && a < 14 && abs(u - (-31 - a * 0.7)) < 3.2 - a * 0.19) return a > 10 ? "G" : tone(lit(v / 8), "G", "g", "h")
}
ikan("martil", 45, 6, martil, "yq")
const MERAH = { G: "V", g: "R", h: "r", H: "o", y: "E", q: "k" }
ikan("martil_merah", 45, 6, (...a) => { const c = martil(...a); return MERAH[c] || c }, "Ek")

// --- ikan viper: pengintai laut senja. 0-3 renang, 4 = menerkam ---------------
ikan("viper", 24, 5, (u, v, f, lit) => {
  const bite = f === 4, hv = abs(v)
  // taring panjang melengkung keluar dari rahang
  for (const [o, L] of [[2.2, 8], [4.6, 6]]) { const t = (u - 12) / L; if (t > 0 && t < 1 && abs(hv - (o + (bite ? 3 : 0.8) * sin(t * 2.4))) < 0.75) return "w" }
  v -= (bite ? 0.6 : 3.6) * sin(f / 4 * TAU - u * 0.2) * clamp((8 - u) / 24, 0, 1)
  const a = abs(v), W = u > 5 ? 5.4 * sqrt(Math.max(0, 1 - ((u - 8) / 7.5) ** 2)) : 3.6 - 2.4 * clamp((5 - u) / 24, 0, 1)
  if (u > -20 && u < 15.4 && a < W) {
    if (u > 11 && hv < (u - 11) * (bite ? 1.1 : 0.5)) return "R"
    if (u > 6.4 && u < 10 && a > W - 2.6 && a < W - 0.3) return u > 7.6 && u < 9.2 ? "y" : "k"
    if (u < 4 && a > W - 1.4 && ((u + 40) % 4) < 1.7) return "t"
    if (a < 0.7 && u < 5) return "k"
    return tone(lit(v / W), "k", "z", "Z")
  }
  if (a > 3 && a < 8 && abs(u - (2 - (a - 3) * 1.1)) < 1.2) return a > 6.5 ? "t" : "Z"
  if (u < -18 && a < 5 && abs(u - (-20 - a * 0.5)) < 1.3) return a > 3 ? "t" : "Z"
}, "ytw")

// --- cumi raksasa (bos laut senja) ----------------------------------------------
ikan("raksasa", 60, 6, (u, v, f, lit) => {
  const a = abs(v), ph = f / 6 * TAU, sq = 1 + 0.06 * sin(ph)
  // lengan
  if (u > 12) {
    const t = (u - 12) / 34
    for (const o of [-9, -6.4, -3.8, -1.3, 1.3, 3.8, 6.4, 9]) {
      const cx = o * (1 + t * 1.25) + sin(ph + u * 0.17 + o * 1.7) * t * 5, len = 36 + 6 * cos(o * 2), w = 2.3 * (1 - (u - 12) / (len - 8)) + 0.7
      if (u < len && abs(v - cx) < w) return (Math.floor(u + abs(o) * 3) % 4) === 0 && abs(v - cx) < w - 0.7 ? "q" : lit((v - cx) / w) > 0 ? "o" : "r"
    }
    for (const o of [-1, 1]) { const cx = o * (12 + t * 8) + sin(ph + u * 0.1 + o) * 3 * t, club = u > 47; if (u < 58 && abs(v - cx) < (club ? 3.6 - abs(u - 52) * 0.35 : 1.2)) return club ? ((Math.floor(u) + Math.floor(v)) % 3 ? "p" : "q") : "r" }
  }
  // kepala dan mata besar
  if (u > -6 && u < 16) {
    const e = Math.hypot(u - 5, a - 10.5)
    if (e < 4.6) return e < 1.4 || (abs(a - 10.5) < 3 && abs(u - 5) < 1) ? "k" : e < 3.4 ? "y" : "E"
    if (a < 11.5 - max0(u - 8) * 0.35) return u < 0 && a < 8 && Math.floor(u) % 3 === 0 ? "R" : tone(lit(v / 11), "R", "r", "o")
  }
  const W = (u > -30 ? 12.5 + 1.5 * sin((u + 6) / 24 * -3.1) : 12.5 * clamp((u + 58) / 28, 0, 1) ** 0.85) * sq
  if (u <= -5 && u > -58 && a < W) {
    const gx = ((u + 90) % 9) - 4.5, gy = ((v + 90 + (Math.floor((u + 90) / 9) & 1) * 4.5) % 9) - 4.5
    if (gx * gx + gy * gy < 2.6 && a < W - 2.5) return "t"
    if (a > W - 1.5 && lit(v / W) < 0) return "V"
    return tone(lit(v / W), "R", "r", "o")
  }
  if (u > -56 && u < -26 && a < W + 13 * sin(clamp((u + 56) / 30, 0, 1) * Math.PI) ** 0.8) return a > W + 8 ? "o" : (Math.floor(a + u * 0.6 + 80) % 5) === 0 ? "R" : "r"
}, "tyE")
function max0(x) { return Math.max(0, x) }
// --- ikan sungut: tubuh gelap di belakang umpan. 0-3 diam, 4 = menggigit ---------
ikan("sungut", 22, 5, (u, v, f, lit) => {
  const bite = f === 4, hv = abs(v)
  if (!bite && u > 8 && u < 20 && abs(v - 1.5 * sin((u - 8) * 0.26)) < 0.6) return "J"
  const gape = bite ? 1.05 : 0.42, jaw = u > 3 && u < 13 && hv < (u - 3) * gape
  const R0 = 10.6 + 0.5 * sin(Math.atan2(v, u) * 9), r = Math.hypot(u * 0.92, v)
  if (jaw && r < R0 + 1.5) return hv > (u - 3) * gape - 2.6 && Math.floor(u) % 2 ? "w" : "k"
  if (r < R0) {
    if (u > 1.5 && u < 4.8 && hv > 6 && hv < 8.8) return u > 3 && hv > 7 ? "k" : "y"
    if (hash(Math.floor(u + 40), Math.floor(v + 40), 8) > 0.9) return "j"
    return tone(lit(v / 10), "j", "J", "i")
  }
  v -= 2 * sin(f / 4 * TAU - u * 0.3) * clamp((-6 - u) / 10, 0, 1)
  const a = abs(v)
  if (u <= -8 && u > -18 && a < 2 + (-8 - u) * 0.6) return Math.floor(v + 40) % 3 ? "J" : "j"
  if (hv > 8 && hv < 15 && abs(u - (-2 - (hv - 8) * 0.8)) < 2) return "i"
}, "yw")

// --- belut penyedot: 0-3 berenang, 4-5 mulut terbuka ------------------------------
ikan("belut", 34, 6, (u, v, f, lit) => {
  const suck = f > 3, hv = abs(v), M = suck ? 12.5 + (f - 4) : 5.6
  if (u > 2 && u < 25) {
    const t = (u - 2) / 23, W = suck ? 3 + (M - 3) * Math.sin(t * 1.9) ** 0.8 : 3 + (M - 3) * Math.sin(t * 2.7)
    if (hv < W) {
      if (suck && u > 7 && hv < W - 2.2) return u > 21 && hv > W - 3.8 ? "w" : (Math.floor(u * 0.5 + f) % 3) ? "k" : "R"
      if (!suck && u > 10 && hv < 0.8) return "k"
      if (u > 8 && u < 11.6 && hv > W - 2.4 && !suck) return "y"
      if (suck && u > 9 && u < 12 && hv > W - 1.4) return "y"
      return tone(lit(v / W), "d", "D", "f")
    }
  }
  v -= 5 * sin(f / (suck ? 2 : 4) * TAU - u * 0.16) * clamp((2 - u) / 26, 0, 1)
  const a = abs(v), W = 3 - 2.1 * clamp((2 - u) / 34, 0, 1)
  if (u <= 2 && u > -33 && a < W) return u < -28 ? "p" : a < 0.7 && Math.floor(u + 60) % 5 < 2 ? "t" : tone(lit(v / W), "d", "D", "f")
}, "ytpw")

// --- sungut raksasa (bos tengah malam): 0-3 berenang, 4-5 rahang terbuka ------------
ikan("sungut_raksasa", 66, 6, (u, v, f, lit) => {
  const open = f > 3, hv = abs(v), th = Math.atan2(v, u), gape = open ? 0.98 : 0.5
  const R0 = 33 + 1.1 * sin(th * 13) + 0.6 * sin(th * 29), r = Math.hypot(u * 0.94, v)
  // rahang dengan gigi jarum panjang
  if (u > 8 && hv < (u - 8) * gape && r < R0 + 3) {
    const d = (u - 8) * gape - hv, k = ((u + 60) % 5) / 5, len = 9 * (1 - abs(k - 0.5) * 2)
    if (d < len && u > 12) return d < 1.2 ? "s" : "w"
    return d > 12 ? "R" : "k"
  }
  if (r < R0) {
    const e = Math.hypot(u - 8, hv - 21)
    if (e < 4.6) return e < 1.8 ? "k" : e < 3.4 ? "y" : "R"
    if (u > 8 && hv < (u - 8) * gape + 2.4) return "p"
    if (abs(((th / TAU * 9 + 9) % 1) - 0.5) < 0.045 && r > 13 && u < 6) return "j"
    if (hash(Math.floor((u + 90) / 3), Math.floor((v + 90) / 3), 3) > 0.9 && u < 4) return "t"
    if (r > R0 - 2.4 && lit(v / 33) < 0.1) return "j"
    return tone(lit(v / 33) - u * 0.004, "j", "J", "i")
  }
  const w = v - 5 * sin(f / 4 * TAU - u * 0.09) * clamp((-24 - u) / 30, 0, 1), a = abs(w)
  if (u <= -28 && u > -58 && a < 7 + (-28 - u) * 0.52) return Math.floor((w + 80) / 2) % 3 === 0 ? "j" : u < -52 ? "p" : "J"
  if (hv > 28 && hv < 50 && abs(u - (-6 - (hv - 28) * 0.75)) < 7 - (hv - 28) * 0.16) return Math.floor(hv) % 4 === 0 ? "j" : hv > 46 ? "p" : "i"
  if (r < R0 + 4 && abs(((th / TAU * 26 + 26) % 1) - 0.5) < 0.12 && u < 2) return "i"
}, "ytw")
// --- PALUNG -----------------------------------------------------------------------
// mutan buta: 0-3 berenang, 4 menggigit, 5 tidur
ikan("mutan", 30, 6, (u, v, f, lit) => {
  const bite = f === 4, sleep = f === 5, hv = abs(v), gape = bite ? 1.1 : sleep ? 0.12 : 0.55, g = f > 3 ? 0 : f
  const th = Math.atan2(v, u), R0 = 13.5 + 1.6 * sin(3 * th + 1) + 0.9 * sin(7 * th), r = Math.hypot(u * 0.82 - 1, v)
  if (u > 4 && hv < (u - 4) * gape && r < R0 + 2.5) { const d = (u - 4) * gape - hv, k = Math.floor(u + 40) % 4; return d < [5, 2.5, 4, 1.5][k] ? "A" : d > 8 ? "L" : "k" }
  if (r < R0) {
    for (const [x, y, q] of [[4, -8.5, 2.2], [-3, 6, 1.7], [-7, -4, 1.4]]) { const e = Math.hypot(u - x, v - y); if (e < q) return sleep ? "I" : e < q * 0.45 ? "k" : "O"; if (e < q + 1) return "I" }
    if (abs(v - 0.3 * u + 2) < 0.8 && u < 4) return "A"      // tulang punggung menonjol
    if (u > 1 && u < 6 && v > 6.5 && v < 8.5) return "A"       // mata tertutup parut
    if (hash(Math.floor((u + 60) / 2), Math.floor((v + 60) / 2), 6) > 0.86) return "I"
    return tone(lit(v / 13), "I", "L", "N")
  }
  if (u < 6 && r < R0 + 5 && abs(((th / TAU * 15 + 15) % 1) - 0.5) < 0.16) return "A"
  const w = v - 4 * sin(g / 4 * TAU - u * 0.2) * clamp((-8 - u) / 14, 0, 1), a = abs(w)
  if (u <= -10 && u > -28 && a < 3.4 + (-14 - u) * (u < -17 ? 0.6 : 0.1)) return Math.floor(w + 60) % 4 === 0 ? "I" : u < -24 ? "N" : "L"
  if (hv > 11 && hv < 22 && abs(u - (-1 - (hv - 11) * 0.9)) < 3 - (hv - 11) * 0.12) return Math.floor(hv) % 3 ? "N" : "I"
}, "OA")
// kerangka hidup: 0-3 berenang, 4 menerkam
ikan("kerangka", 28, 5, (u, v, f, lit) => {
  const bite = f === 4, hv = abs(v)
  if (u > 5) {
    const r = Math.hypot((u - 11) * 0.72, v * 1.05)
    if (u > 10 && hv < (u - 10) * (bite ? 1 : 0.34)) return (hv > (u - 10) * (bite ? 1 : 0.34) - 2.2 && Math.floor(u) % 2) ? "A" : null
    if (r < 7.6) { const e = Math.hypot(u - 9.5, hv - 4); if (e < 2.3) return e < 1.3 ? "O" : "k"; return tone(lit(v / 7), "F", "C", "A") }
    return
  }
  v -= 4.2 * sin((bite ? 0 : f) / 4 * TAU - u * 0.17) * clamp((8 - u) / 24, 0, 1)
  const a = abs(v)
  if (u > -20 && a < 1.5) return Math.floor(u + 60) % 3 === 0 ? "F" : "A"
  if (u > -17 && u < 5) { const L = 11 - Math.abs(u + 3) * 0.42, k = ((u + 60 + a * 0.55) % 4.2); if (a < L && k < 1.7) return a > L - 2 ? "C" : k < 0.7 ? "F" : "A" }
  if (u <= -18 && u > -27 && a < 2 + (-18 - u) * 0.95 && (a > (-18 - u) * 0.95 - 1.4 || Math.floor(a) % 3 === 0)) return "A"
}, "O")
sprite("tumpukan", { w: 38, h: 30, outline: "k" }, line(4, 20, 30, 24, "A", 2), line(6, 25, 26, 15, "C", 2), line(10, 12, 32, 18, "A", 2), line(18, 8, 14, 26, "F", 2), line(24, 10, 30, 26, "C", 2), circ(19, 13, 7, "C"), circ(18, 12, 6, "A"), circ(16, 13, 2, "k"), circ(22, 13, 2, "k"), px(16, 13, "O"), px(22, 13, "O"), rect(16, 18, 1, 3, "k"), rect(19, 18, 1, 3, "k"), rect(22, 18, 1, 3, "k"))
// kepiting palung: cangkang keras di depan. 0-3 jalan, 4 capit terbuka, 5 menjepit
ikan("kepiting", 32, 6, (u, v, f, lit) => {
  const hv = abs(v), g = f > 3 ? 0 : f, side = v < 0 ? -1 : 1
  // capit besar di depan
  const cx = f === 5 ? 21 : f === 4 ? 17 : 15, cy = f === 5 ? 6 : f === 4 ? 17 : 14, e = Math.hypot((u - cx) * 0.8, hv - cy)
  if (e < 7.2) { if (f !== 5 && u > cx + 1 && abs(hv - cy + (f === 4 ? 1.5 : 0.5)) < (u - cx) * (f === 4 ? 0.55 : 0.2)) return null; return e > 5.6 ? "S" : tone(lit(v / 18), "T", "U", "p") }
  if (abs((hv - 11) - (u - 4) * ((cy - 11) / Math.max(1, cx - 4))) < 2.2 && u > 3 && u < cx) return "T"
  const r = Math.hypot(u * 1.12 + 1, v * 0.86)
  if (r < 12.8) {
    if (u > 7.4) return Math.floor(hv) % 3 === 2 && hv > 2 ? "O" : "S"
    if (Math.hypot(u + 2, hv - 5) < 2.3 || Math.hypot(u + 7, v) < 1.8) return "S"
    if (r > 11.4) return "S"
    if (abs(u - 4 + hv * hv * 0.03) < 0.7) return "S"
    return tone(lit(v / 13) - u * 0.02, "S", "T", "U")
  }
  for (let i = 0; i < 4; i++) { const b = -10 + i * 5 + 1.8 * sin(g / 4 * TAU + i * 1.9 + side), t = (hv - 9) / 15; if (t > 0 && t < 1) { const x = b + (i - 1.8) * 4 * t - 5 * t * t; if (abs(u - x) < 1.6 - t * 0.9) return t > 0.72 ? "p" : t > 0.36 ? "U" : "T" } }
}, "O")
// jantung palung
{
  const N = []
  for (let f = 0; f < 4; f++) { N.push("_jantung" + f); sprite("_jantung" + f, { w: 36, h: 36, outline: "k" }, (c) => { const s = [1, 1.12, 1.24, 1.08][f]; for (let y = 0; y < 36; y++) for (let x = 0; x < 36; x++) { const dx = (x - 17.5) / s, dy = (y - 18) / s, th = Math.atan2(dy, dx), r = sqrt(dx * dx * 1.15 + dy * dy), R0 = 10 + 1.4 * sin(th * 2 + 0.8) + 0.8 * sin(5 * th); if (r < R0) { const vein = abs(dx + 3 * sin(dy * 0.45)) < 0.7 || (dy > 0 && abs(dx - dy * 0.8 - 1) < 0.7) || (dy < 2 && abs(dx + dy * 0.9 + 4) < 0.7); c.px(x, y, vein ? (f === 2 ? "E" : "o") : Math.hypot(dx + 4, dy + 4) < 3.2 ? "N" : r > R0 - 2 ? "R" : "r") } else if (abs(((th / TAU * 6 + 6.3) % 1) - 0.5) < 0.1 && r < R0 + 5) c.px(x, y, r > R0 + 3 ? "I" : "R") } c.rect(16, 3, 4, 5, "R"); c.rect(17, 3, 2, 5, "o") }) }
  sheet("jantung", N, { cols: 4, pad: 0 })
}
// Leviathan: kepala (0 tertutup, 1 separuh, 2 menganga), ruas (0 biasa, 1 menyala, 2 hancur), ekor
ikan("leviathan", 48, 3, (u, v, f, lit) => {
  const gape = [0.1, 0.42, 0.8][f], hv = abs(v), jaw = u > -2
  const W = u > 0 ? 17 * sqrt(Math.max(0, 1 - (u / 42) ** 2)) + (u > 26 ? 2.5 : 0) + (f * 4.5) * clamp(u / 40, 0, 1) : 17 + 2.4 * sin(u * 0.4) * (u < -8 ? 1 : 0) - clamp((-14 - u) / 20, 0, 1) * 4
  if (jaw && u > 6 && hv < (u - 6) * gape) { const d = (u - 6) * gape - hv, k = Math.floor(u + 90) % 5; if (u < 40 && d < [8, 6.5, 4, 2, 0][k] * (0.6 + f * 0.25)) return d < 1 ? "C" : "A"; return Math.hypot(u, hv * 1.25) < 33 ? (d > 7 ? "L" : "k") : null }
  if (u > -30 && u < 42 && hv < W) {
    for (const [x, y, q] of [[6, 11, 2.6], [0, 13, 2.1], [-6, 13.5, 1.6]]) { const e = Math.hypot(u - x, hv - y); if (e < q) return e < q * 0.4 ? "k" : "O"; if (e < q + 1.2) return "W" }
    if (hv < 2.2 && u < 4) return Math.floor(u + 90) % 5 < 2 ? "C" : "F"
    if (hv > W - 1.8) return "W"
    if (Math.floor((u + 90) / 6 + hv * 0.12) % 2 && hv > 4 && u < 20) return tone(lit(v / 17), "W", "u", "u")
    return tone(lit(v / 17), "W", "u", "g")
  }
  // tanduk dan sirip duri
  for (const [x, y, a, L, w] of [[-10, 15, 2.5, 24, 2.6], [-20, 13, 2.2, 20, 2.2], [2, 17, 2.7, 14, 1.8]]) { const dx = u - x, dy = hv - y, p = dx * cos(a) + dy * sin(a), q = abs(-dx * sin(a) + dy * cos(a)); if (p > 0 && p < L && q < w * (1 - p / L) + 0.4) return p > L - 7 ? "A" : "F" }
}, "O")
ikan("ruas", 24, 3, (u, v, f, lit) => {
  const hv = abs(v), r = Math.hypot(u * 0.95, v)
  if (f === 1) { const q = Math.hypot(u, v); if (q < 7.4) return q < 3 ? "w" : q < 5.2 ? "O" : "Q"; if (q < 8.8) return "W" }
  if (f === 2) { const q = Math.hypot(u, v); if (q < 6.5) return hash(Math.floor(u + 40), Math.floor(v + 40), 5) > 0.6 ? "I" : "k"; if (q < 8) return "L" }
  if (r < 14) { if (hv < 1.8 && f !== 1) return "C"; if (hv > 11.4 || u < -11) return "W"; if (abs(u - 5 + hv * 0.35) < 0.9) return "W"; return tone(lit(v / 14), "W", "u", "g") }
  if (hv > 11 && hv < 22 && abs(u - (2 - (hv - 11) * 0.9)) < 2.6 - (hv - 11) * 0.2) return hv > 18 ? "A" : "F"
}, "OwQ")
ikan("ekor", 26, 1, (u, v, f, lit) => {
  const a = abs(v), W = 11 * clamp((u + 20) / 34, 0, 1)
  if (u > -20 && u < 14 && a < W) return a < 1.4 ? "C" : a > W - 1.4 ? "W" : tone(lit(v / 11), "W", "u", "g")
  if (u < -6 && u > -25 && a < 15 && abs(u - (-10 - a * 0.85)) < 3 - a * 0.13) return a > 10 ? "A" : "F"
})
// umpan bercahaya
{
  const N = []
  for (let f = 0; f < 4; f++) { N.push("_umpan" + f); sprite("_umpan" + f, { w: 20, h: 20, outline: "k" }, (c) => { const r = [5, 6, 7, 6][f]; c.circ(9, 9, r, "D"); c.circ(9, 9, r - 1, "t"); c.circ(9, 9, r - 3, "w"); c.px(7, 6, "w"); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + f * 0.3; c.px(Math.round(9 + cos(a) * (r + 2)), Math.round(9 + sin(a) * (r + 2)), "t") } }) }
  sheet("umpan", N, { cols: 4, pad: 0 })
}
// potongan tentakel: pasangan bayang luar + isi, besar ke kecil, lalu gada
{
  const N = [], add = (n, fn) => { N.push("_t_" + n); sprite("_t_" + n, { w: 26, h: 26 }, fn) }
  for (const [i, r] of [[0, 8], [1, 6], [2, 4], [3, 9]]) {
    add("luar" + i, (c) => c.circ(13, 13, r + 1, "k"))
    add("isi" + i, (c) => { c.circ(13, 13, r, i === 3 ? "P" : "R"); c.circ(12, 12, r - 1, i === 3 ? "p" : "r"); c.circ(11, 10, Math.max(1, r - 5), i === 3 ? "q" : "o"); if (i === 3) for (const [x, y] of [[9, 15], [14, 17], [17, 12], [13, 13]]) c.rect(x, y, 2, 2, "w"); else c.rect(13, 14, r > 5 ? 3 : 2, r > 5 ? 3 : 2, "q") })
  }
  sheet("tentakel", N, { cols: N.length, pad: 0 })
}
// --- teman ------------------------------------------------------------------------
ikan("remora", 10, 4, (u, v, f, lit) => {
  v -= 1.3 * sin(f / 4 * TAU - u * 0.4) * clamp((4 - u) / 10, 0, 1)
  const a = abs(v), W = u > 1 ? 2.6 * sqrt(Math.max(0, 1 - ((u - 1) / 7) ** 2)) : 2.6 - 1.8 * clamp((1 - u) / 8, 0, 1)
  if (u > -7 && u < 8 && a < W) return u > 3 && u < 5 && a > 1 ? "k" : a < 0.7 ? "g" : lit(v / W) > 0 ? "w" : "s"
  if (a > 2 && a < 4.6 && abs(u - (1 - (a - 2))) < 1) return "s"
  if (u < -5.5 && a < 3 && abs(u - (-7 - a * 0.6)) < 1) return "h"
})
{
  const N = []
  for (let f = 0; f < 6; f++) { N.push("_anak" + f); sprite("_anak" + f, { w: 18, h: 18, outline: "k" }, (c) => { const p = f / 6 * TAU, r0 = 4.6 + 0.8 * sin(p); for (let y = 0; y < 18; y++) for (let x = 0; x < 18; x++) { const dx = x - 8.5, dy = y - 8.5, r = sqrt(dx * dx + dy * dy), th = Math.atan2(dy, dx); if (r < r0) c.px(x, y, r < 1.6 ? "w" : r > r0 - 1.2 ? "s" : "t"); else if (r < r0 + 3.2 - sin(p) && cos(6 * th + sin(r + p)) > 0.6) c.px(x, y, "s") } }) }
  sheet("anak", N, { cols: 6, pad: 0 })
  const S = []
  for (let f = 0; f < 4; f++) { S.push("_selubung" + f); sprite("_selubung" + f, { w: 52, h: 52 }, (c) => { for (let y = 0; y < 52; y++) for (let x = 0; x < 52; x++) { const dx = x - 25.5, dy = y - 25.5, r = sqrt(dx * dx + dy * dy), th = Math.atan2(dy, dx), R0 = 23 + 0.9 * sin(3 * th + f / 4 * TAU); if (abs(r - R0) < 0.7) c.px(x, y, th < -1.2 && th > -2.8 ? "w" : "c"); else if (abs(r - R0 + 3) < 0.7 && th < -1.8 && th > -2.6) c.px(x, y, "w") } }) }
  sheet("selubung", S, { cols: 4, pad: 0 })
}

// --- ubur-ubur: 0-5 berdenyut, 6-8 menyetrum ---------------------------------
{
  const names = []
  for (let f = 0; f < 9; f++) {
    const n = `_ubur_${f}`; names.push(n)
    sprite(n, { w: 34, h: 34, outline: f > 5 ? "y" : "k" }, (c) => {
      const zap = f > 5, p = (f % 6) / 6 * TAU, r0 = zap ? 9.5 : 9 + 1.5 * sin(p)
      for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) {
        const dx = x - 16.5, dy = y - 16.5, r = sqrt(dx * dx + dy * dy), th = Math.atan2(dy, dx)
        const R0 = r0 * (1 + 0.07 * cos(8 * th))
        if (r < R0) {
          const g = abs(r - 4.6) < 1.1 && abs(sin(2 * th)) > 0.45
          const rib = r > R0 - 2.4 && cos(16 * th) > 0.35
          const L = (-dx * 0.6 - dy * 0.8) / R0
          c.px(x, y, g ? (zap ? "Y" : "P") : r > R0 - 1.2 ? (zap ? "w" : "q") : rib ? (zap ? "y" : "P") : L > 0.42 ? (zap ? "w" : "q") : (zap ? "E" : "p"))
        } else {
          const L = r0 + 5.5 - 1.4 * sin(p)
          if (r < L && cos(8 * th + sin(r * 0.9 + p) * 0.9) > 0.72) c.px(x, y, zap ? "E" : "q")
        }
      }
      if (zap) {
        const g = c.rng(f * 7 + 3)
        for (let i = 0; i < 6; i++) {
          let th = (i + g()) / 6 * TAU, r = 10, x = 16.5 + cos(th) * r, y = 16.5 + sin(th) * r
          for (let j = 0; j < 3; j++) {
            th += (g() - 0.5) * 1.1; r += 2.1
            const X = 16.5 + cos(th) * r, Y = 16.5 + sin(th) * r
            c.line(Math.round(x), Math.round(y), Math.round(X), Math.round(Y), j ? "y" : "w"); x = X; y = Y
          }
        }
      }
    })
  }
  sheet("ubur", names, { cols: 9, pad: 0 })
}

// --- benda kecil --------------------------------------------------------------
{
  const N = []
  const add = (n, ...r) => { sprite("_i_" + n, ...r); N.push("_i_" + n) }
  const O = { w: 14, h: 14, outline: "k" }
  for (let i = 0; i < 4; i++) add("mutiara" + i, O, (c) => {
    c.circ(6, 6, 3, "s"); c.circ(6, 6, 2, "q"); c.px(5, 5, "w"); c.px(5, 4, "w"); c.px(8, 8, "h")
    if (i === 1) { c.px(8, 4, "w") } if (i === 2) { c.px(9, 3, "w"); c.hline(8, 3, 3, "w"); c.vline(9, 2, 3, "w") } if (i === 3) c.px(9, 3, "w")
  })
  const hati = `
    ..............
    ..............
    ...rr...rr....
    ..rrrr.rrrr...
    .rrwrrrrrrrr..
    .rwrrrrrrrrR..
    .rrrrrrrrrrR..
    .rrrrrrrrrRR..
    ..rrrrrrrRR...
    ...rrrrrRR....
    ....rrrRR.....
    .....rRR......
    ......R.......
    ..............`
  add("hati", O, hati)
  add("hati_kosong", O, hati, (c) => c.recolor({ r: "g", R: "G", w: "h" }))
  add("siap", O, `
    ..............
    ............w.
    ...........w..
    ..........w...
    .........s....
    ........s.....
    ..yy...s......
    ..yybbcs......
    ...bbbcc......
    ...bbbbb......
    ..nbbbbyy.....
    ..n.nbb.yy....
    .nn...........
    ..............`)
  add("belum", O, stamp("_i_siap", -1, -1), (c) => c.recolor({ w: "g", s: "g", y: "g", b: "G", c: "g", n: "G", k: "." }))
  add("tinta0", { w: 14, h: 14, outline: "l" }, circ(6, 6, 3, "V"), px(5, 5, "l"), px(5, 4, "l"), px(4, 5, "v"), px(10, 8, "V"))
  add("tinta1", { w: 14, h: 14, outline: "l" }, circ(6, 6, 3, "V"), px(6, 4, "l"), px(5, 4, "l"), px(4, 5, "v"), px(3, 10, "V"), px(2, 5, "V"))
  add("bintang", O, `
    ..............
    ......y.......
    ......y.......
    .....yyy......
    .yyyyEEyyyyy..
    ..yyyEEyyyy...
    ...yyyyyyy....
    ....yyyyy.....
    ....yyyyy.....
    ...yyy.yyy....
    ...yy...yy....
    ..............
    ..............`)
  add("gelembung0", { w: 16, h: 16 }, ring(8, 8, 1, "6"))
  add("gelembung1", { w: 16, h: 16 }, ring(8, 8, 2, "6"), px(7, 7, "w"))
  add("gelembung2", { w: 16, h: 16 }, ring(8, 8, 4, "6"), px(6, 6, "w"), px(7, 5, "w"), px(6, 7, "w"))
  // pxl menambah 2px untuk outline; gelembung tanpa outline tetap dipusatkan di mesin.
  sheet("benda", N, { cols: N.length, pad: 0 })
}

// ledakan gelembung, 6 frame
{
  const N = []
  for (let f = 0; f < 6; f++) {
    N.push("_puff" + f)
    sprite("_puff" + f, { w: 40, h: 40 }, (c) => {
      const g = c.rng(5)
      if (f < 2) { c.circ(20, 20, 5 + f * 4, "w"); if (f) c.circ(20, 20, 6, "_") }
      for (let i = 0; i < 11; i++) {
        const th = i / 11 * TAU + g() * 0.5, d = (4 + g() * 5) + f * (2 + g() * 1), r = Math.round((2 + g() * 2.4) * (1 - f / 6.5))
        const x = Math.round(20 + cos(th) * d), y = Math.round(20 + sin(th) * d)
        if (f < 3) c.circ(x, y, r, i % 3 ? "6" : "w"); else c.ring(x, y, Math.max(1, r), "6")
      }
    })
  }
  sheet("puff", N, { cols: 6, pad: 0 })
}
// tanda musuh akan muncul: pusaran, 6 frame
{
  const N = []
  for (let f = 0; f < 6; f++) {
    N.push("_pusar" + f)
    sprite("_pusar" + f, { w: 32, h: 32 }, (c) => {
      for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
        const dx = x - 15.5, dy = y - 15.5, r = sqrt(dx * dx + dy * dy), th = Math.atan2(dy, dx)
        if (r < 14.5 && r > 2 && sin(3 * th + r * 0.55 - f / 6 * TAU) > 0.62) c.px(x, y, r > 10 ? "r" : "o")
      }
    })
  }
  sheet("pusar", N, { cols: 6, pad: 0 })
}

// --- ikon peningkatan 20x20 ----------------------------------------------------
{
  const N = [], O = { w: 20, h: 20, outline: "k" }
  const add = (n, ...r) => { sprite("_u_" + n, O, ...r); N.push("_u_" + n) }
  add("paruh", line(3, 16, 10, 9, "b", 4), line(9, 10, 18, 1, "s", 1), line(10, 10, 18, 2, "w", 1), px(9, 8, "w"), px(4, 13, "c"), px(6, 11, "c"), poly([0, 13, 3, 13, 3, 20, 0, 20], "n"), poly([3, 17, 8, 17, 8, 20, 3, 20], "n"))
  add("sirip", poly([3, 17, 6, 4, 17, 1, 13, 9, 15, 11, 10, 13, 11, 16], "y"), line(5, 15, 14, 3, "Y"), line(5, 15, 12, 9, "Y"), line(5, 15, 9, 13, "Y"), circ(4, 16, 2, "b"))
  add("napas", ring(7, 12, 6, "c"), circ(7, 12, 5, "b"), circ(6, 11, 3, "c"), px(4, 9, "w"), px(5, 8, "w"), circ(15, 6, 3, "c"), px(14, 5, "w"), circ(11, 1, 1, "c"))
  add("kulit", poly([10, 1, 18, 4, 17, 12, 10, 19, 3, 12, 2, 4], "r"), poly([10, 1, 18, 4, 17, 12, 10, 19], "R"), rect(9, 5, 2, 9, "w"), rect(6, 8, 8, 2, "w"))
  add("pusaran", (c) => { for (let i = 0; i < 70; i++) { const th = i * 0.21, r = 1 + i * 0.12; c.px(Math.round(9.5 + cos(th) * r), Math.round(9.5 + sin(th) * r), i > 45 ? "c" : "w"); c.px(Math.round(9.5 + cos(th) * r + 1), Math.round(9.5 + sin(th) * r), i > 45 ? "b" : "c") } })
  add("petir", poly([11, 0, 3, 11, 9, 11, 6, 20, 17, 7, 11, 7, 15, 0], "y"), poly([11, 0, 3, 11, 7, 11, 13, 0], "E"), line(9, 11, 7, 17, "Y"))
  add("racun", circ(6, 13, 5, "M"), circ(14, 14, 4, "M"), circ(12, 7, 5, "M"), circ(6, 12, 4, "m"), circ(13, 13, 3, "m"), circ(12, 6, 4, "m"), circ(5, 11, 1, "a"), circ(11, 5, 1, "a"), px(14, 12, "a"), rect(9, 11, 2, 2, "k"), rect(13, 8, 2, 2, "k"))
  add("ganda", line(2, 12, 12, 2, "w", 1), line(2, 13, 12, 3, "s", 1), line(8, 18, 18, 8, "w", 1), line(8, 19, 18, 9, "s", 1), circ(3, 13, 2, "b"), circ(9, 17, 2, "b"), px(2, 12, "c"), px(8, 16, "c"))
  add("gelembung", circ(9, 9, 9, "c"), circ(9, 9, 8, "b"), circ(9, 9, 6, "n"), line(4, 5, 7, 3, "w"), px(3, 7, "w"), poly([5, 9, 11, 6, 14, 10, 11, 13], "y"), poly([6, 9, 3, 6, 3, 13], "Y"), px(12, 9, "k"))
  add("dahaga", `
    ....................
    ...rrrr....rrrr.....
    ..rrrrrr..rrrrrr....
    .rrwwrrrrrrrrrrrr...
    .rwwrrrrrrrrrrrrR...
    .rwrrrrrrrrrrrrRR...
    .rrrrrrrrrrrrrrRR...
    .rrrwwrrrrrwwrrRR...
    ..rrwwrrrrrwwrRR....
    ..rrwwrrrrrwwrRR....
    ...rrwrrrrrwrRR.....
    ....rrrrrrrrRR......
    .....rrrrrrRR.......
    ......rrrrRR........
    .......rrRR.........
    ........RR..........`)
  add("remora", (c) => { c.ellipse(9, 10, 8, 3, "s"); c.ellipse(9, 9, 7, 2, "w"); c.poly([0, 5, 4, 10, 0, 15], "h"); c.poly([8, 12, 12, 12, 8, 17], "h"); c.poly([8, 7, 12, 7, 8, 3], "h"); c.rect(13, 8, 2, 2, "k"); c.hline(5, 9, 6, "g") })
  add("penjaga", (c) => { for (let i = 0; i < 5; i++) c.line(4 + i * 3, 9, 3 + i * 3 + (i % 2) * 2, 18, i % 2 ? "s" : "t"); c.ellipse(9, 7, 8, 6, "t"); c.rect(1, 10, 18, 4, "_"); for (let i = 0; i < 5; i++) c.line(4 + i * 3, 9, 3 + i * 3 + (i % 2) * 2, 18, i % 2 ? "s" : "t"); c.hline(2, 9, 15, "s"); c.circ(6, 5, 1, "w"); c.rect(6, 7, 2, 2, "k"); c.rect(11, 7, 2, 2, "k") })
  // kutukan
  add("taring", poly([3, 1, 9, 1, 8, 10, 5, 18], "w"), poly([11, 1, 17, 1, 15, 18, 12, 10], "w"), line(4, 3, 6, 14, "s"), line(12, 3, 14, 14, "s"), rect(2, 0, 16, 3, "R"), px(5, 18, "r"), px(15, 18, "r"), px(5, 19, "r"))
  add("lapar", circ(9, 10, 8, "z"), circ(9, 10, 6, "k"), circ(9, 10, 3, "q"), px(8, 9, "w"), line(2, 17, 17, 2, "r", 2))
  add("mata", ellipse(9, 10, 9, 6, "E"), circ(9, 10, 5, "y"), circ(9, 10, 3, "Y"), rect(8, 6, 3, 9, "k"), px(7, 8, "w"), line(3, 2, 5, 4, "y"), line(9, 0, 9, 2, "y"), line(15, 2, 13, 4, "y"))
  add("panas", poly([10, 0, 16, 8, 17, 14, 13, 19, 6, 19, 2, 14, 3, 8, 7, 10], "r"), poly([10, 6, 14, 12, 12, 18, 7, 18, 5, 13, 8, 13], "Y"), poly([10, 12, 12, 15, 10, 18, 8, 16], "E"))
  sheet("ikon", N, { cols: 16, pad: 0 })
}
// --- ikon tombol versi portal, 18x18 --------------------------------------------
{
  const N = [], O = { w: 18, h: 18, outline: "k" }, add = (n, ...r) => { sprite("_t_" + n, O, ...r); N.push("_t_" + n) }
  add("main", poly([4, 1, 16, 8.5, 4, 16], "w"), poly([4, 9, 15, 9, 4, 16], "s"))
  add("harian", rect(2, 3, 14, 13, "w"), rect(2, 3, 14, 4, "r"), rect(2, 14, 14, 2, "s"), rect(4, 1, 2, 4, "n"), rect(12, 1, 2, 4, "n"), rect(4, 9, 2, 2, "s"), rect(8, 9, 2, 2, "s"), rect(12, 9, 2, 2, "s"), rect(4, 12, 2, 2, "s"), rect(8, 12, 2, 2, "Y"))
  add("buku", rect(2, 2, 13, 14, "b"), rect(2, 2, 3, 14, "n"), rect(5, 13, 10, 2, "w"), rect(5, 15, 10, 1, "n"), circ(10, 7, 3, "y"), circ(10, 7, 1, "Y"))
  add("cerita", rect(1, 2, 16, 10, "w"), rect(1, 11, 16, 1, "s"), poly([4, 12, 9, 12, 4, 17], "w"), rect(4, 5, 10, 1, "b"), rect(4, 8, 7, 1, "b"))
  add("latihan", circ(8, 9, 7, "r"), circ(8, 9, 5, "w"), circ(8, 9, 3, "r"), circ(8, 9, 1, "w"), line(9, 8, 15, 2, "Y", 2), line(14, 1, 14, 3, "y"), line(14, 3, 16, 3, "y"))
  add("peringkat", ring(4, 5, 3, "Y"), ring(13, 5, 3, "Y"), rect(4, 1, 10, 7, "y"), poly([4, 8, 14, 8, 11, 12, 7, 12], "y"), rect(5, 2, 2, 6, "E"), rect(12, 1, 2, 8, "Y"), rect(8, 11, 2, 3, "Y"), rect(5, 14, 8, 2, "e"))
  add("ulang", `
    ..................
    ...........w......
    ...........ww.....
    .....wwwwwwwww....
    ....wwwwwwwwwww...
    ...www.....www....
    ..www......ww.....
    ..ww.......w......
    ..ww..............
    ..ww..........ss..
    ..ww..........ss..
    ..www........sss..
    ...www......sss...
    ....ssssssssss....
    .....ssssssss.....
    ..................`)
  add("gir", (c) => { for (let y = 0; y < 18; y++) for (let x = 0; x < 18; x++) { const dx = x - 8.5, dy = y - 8.5, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (r > 2.4 && r < (cos(a * 8) > 0.1 ? 8.2 : 6)) c.px(x, y, dy > 2.5 ? "s" : "w") } })
  add("endless", (c) => { for (const [cx, k] of [[4.5, "c"], [12.5, "w"]]) for (let y = 0; y < 18; y++) for (let x = 0; x < 18; x++) { const r = Math.hypot(x - cx, y - 8.5); if (r > 1.9 && r < 4.7) c.px(x, y, k) } for (let i = 0; i < 6; i++) c.rect(6 + i, 6 + i, 2, 1, "w") })
  add("arus", circ(8, 7, 6, "w"), rect(5, 11, 8, 5, "w"), rect(4, 6, 3, 3, "k"), rect(10, 6, 3, 3, "k"), rect(8, 9, 1, 2, "k"), rect(6, 13, 1, 3, "s"), rect(8, 13, 1, 3, "s"), rect(10, 13, 1, 3, "s"))
  add("iklan", rect(1, 3, 16, 12, "n"), rect(3, 5, 12, 8, "c"), poly([7, 6, 12, 9, 7, 12], "w"))
  add("menu", poly([8.5, 1, 17, 9, 1, 9], "r"), rect(3, 9, 12, 7, "w"), rect(3, 14, 12, 2, "s"), rect(7, 10, 4, 6, "e"))
  sheet("ikon_menu", N, { cols: 12, pad: 0 })
}
// --- stiker "Skor terbaik" versi portal: bintang bergerigi yang berputar, dengan kilau yang lewat, 6 gambar 44x44 --------
{
  const N = [], G = 14, F = 6, T = Math.PI * 2 / G
  for (let f = 0; f < F; f++) {
    sprite("_s_" + f, { w: 44, h: 44 }, (c) => {
      const at = (x, y) => { const dx = x - 21.5, dy = y - 21.5, r = Math.hypot(dx, dy), a = (((Math.atan2(dy, dx) + f / F * T) % T) + T) % T, g = 1 - abs(a / T - 0.5) * 2; return [r, 16.6 + g * 4.6, dx, dy] }
      for (let y = 0; y < 44; y++) for (let x = 0; x < 44; x++) {
        const [r, R, dx, dy] = at(x, y); if (r > R) continue
        if (r > R - 1.3) { c.px(x, y, "k"); continue }
        const s = dx + dy, k = -34 + f * 17, L = -dx * 0.5 - dy * 0.86
        if (r > 16) c.px(x, y, L > 4 ? "E" : L > -9 ? "y" : "Y")
        else if (r > 14.9) c.px(x, y, "k")
        else c.px(x, y, f < 5 && (abs(s - k) < 1.6) ? "E" : L < -9 ? "R" : "r")
      }
    })
    N.push("_s_" + f)
  }
  sheet("stiker", N, { cols: F, pad: 0 })
}
// huruf bawaan pxl untuk angka dan tulisan di arena
sprite("huruf", { w: 4 * 44, h: 5 }, (c) => { [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-!x:./ "].forEach((ch, i) => ch !== " " && c.text(i * 4, 0, ch, "w")) })

// --- karang tampak atas ----------------------------------------------------------
const polar = (R, fn) => (c) => { for (let y = 0; y < R * 2; y++) for (let x = 0; x < R * 2; x++) { const dx = x + 0.5 - R, dy = y + 0.5 - R, r = sqrt(dx * dx + dy * dy); const key = fn(r, Math.atan2(dy, dx), (-dx * 0.6 - dy * 0.8) / R, dx, dy); if (key) c.px(x, y, key) } }
const K = (n, R, fn) => sprite("_k_" + n, { w: R * 2, h: R * 2, outline: "k" }, polar(R, fn))
K("otak", 15, (r, t, L, x, y) => r > 14.4 + 0.6 * sin(5 * t) ? null : sin(x * 0.85 + 2.2 * sin(y * 0.42)) + cos(y * 0.8 + 1.8 * sin(x * 0.45)) > 0.45 ? (L > 0.3 ? "r" : "R") : L > -0.12 ? "o" : "r")
K("otak_s", 10, (r, t, L, x, y) => r > 9.6 ? null : sin(x * 0.95 + 2 * sin(y * 0.5)) + cos(y * 0.9 + 1.6 * sin(x * 0.5)) > 0.5 ? "P" : L > 0.2 ? "q" : "p")
K("meja", 18, (r, t, L) => { const e = 16.6 + 1.2 * sin(7 * t) + 0.6 * sin(13 * t); if (r > e) return; if (r > e - 1.6) return "E"; if (cos(18 * t) > 0.86 && r > 6) return "Y"; return abs(r - 8) < 0.7 ? "Y" : L > 0.25 ? "E" : "y" })
K("cabang", 17, (r, t, L) => { const w = 1 - r / 17; const b = Math.max(cos(7 * t + 0.5 * sin(r * 0.5)), r > 7 ? cos(14 * t + 1.2) - 0.05 : -1); return r < 4 || (r < 16.5 && b > 0.35 + 0.35 * (1 - w)) ? (r > 13.5 ? "q" : L > 0.1 ? "l" : "v") : null })
K("anemon", 11, (r, t, L) => { const s = cos(11 * t + r * 0.35); return r < 3 ? "P" : r < 10.5 && s > -0.15 ? (r > 8.4 ? "w" : s > 0.55 ? "q" : "p") : r < 8 ? "P" : null })
sprite("_k_tabung", { w: 24, h: 22, outline: "k" }, (c) => { for (const [x, y, r] of [[7, 6, 5], [17, 7, 6], [10, 15, 6], [19, 17, 4]]) { c.circ(x, y, r, "Y"); c.circ(x - 1, y - 1, r - 1, "y"); c.circ(x, y, r - 3, "e"); if (r > 4) c.px(x, y, "R") } })
K("batu", 14, (r, t, L) => r > 12.8 + 1.2 * sin(3 * t + 1) + 0.8 * sin(5 * t) ? null : r > 10 && L < -0.35 ? "G" : L > 0.38 ? "H" : L > 0.05 ? "h" : "g")
K("batu_s", 8, (r, t, L) => r > 7 + 0.9 * sin(3 * t) ? null : L > 0.3 ? "H" : L > -0.2 ? "h" : "g")
K("bintanglaut", 8, (r, t, L) => { const R0 = 4.6 + 3.2 * cos(5 * t + 1.3); return r < Math.max(2.4, R0) ? (r < 1.2 || (cos(5 * t + 1.3) > 0.93 && Math.floor(r) % 2) ? "E" : L > -0.1 ? "o" : "r") : null })
sprite("_k_kerang", { w: 9, h: 8, outline: "2", swap: { q: "6", p: "4", P: "3" } }, `
  ..qqqqq..
  .qpqpqpq.
  qpqpqpqpq
  qpqpqpqpq
  .pqpqpqp.
  ..pqpqp..
  ...PPP...
  ..PP.PP..`)
K("kristal", 12, (r, t, L, x, y) => { const k = Math.floor((t + Math.PI) / TAU * 7), o = [11.5, 7, 10, 8, 11, 6.5, 9][k], s = abs((((t + Math.PI) / TAU * 7) % 1) - 0.5); return r < o * (1 - s * 0.9) ? (r > o - 4 ? "w" : s < 0.12 ? "t" : L > 0 ? "t" : "c") : r < 3 ? "b" : null })
K("cambuk", 14, (r, t, L) => { const w = cos(5 * t + r * 0.33); return r < 2.5 ? "v" : r < 13.5 && w > 0.45 + r * 0.025 ? (r > 10.5 ? "t" : r > 7 ? "c" : "b") : null })
// cerobong panas dan cacing tabung untuk tengah malam
K("cerobong", 16, (r, t, L) => { const e = 14.6 + 1.1 * sin(4 * t) + 0.7 * sin(9 * t); return r > e ? null : r < 3.4 ? "E" : r < 5 ? "y" : r < 6.6 ? "Y" : r < 7.8 ? "r" : abs(sin(5 * t + r * 0.5)) < 0.16 ? "R" : L > 0.3 ? "h" : L > -0.1 ? "g" : "G" })
sprite("_k_cacing", { w: 24, h: 24, outline: "k" }, (c) => { for (const [x, y, r] of [[6, 7, 3], [14, 5, 3], [18, 12, 3], [10, 13, 4], [5, 17, 3], [15, 19, 3]]) { c.circ(x, y + 2, r, "h"); c.circ(x, y, r, "H"); c.circ(x, y, r - 1, "r"); c.px(x - 1, y - 1, "p"); c.px(x + 1, y, "p"); c.px(x, y + 1, "o") } })
// telur palung yang menyala, dan kerangka paus
K("telur", 12, (r, t, L, x, y) => { for (const [a, b, q] of [[-4, -4, 4.6], [4.5, -3, 4], [0, 4.6, 4.8], [-7, 4, 3]]) { const e = Math.hypot(x - a, y - b); if (e < q) return e < q * 0.36 ? "I" : e < q * 0.7 ? "O" : "Q" } return null })
K("tulang", 11, (r, t, L, x, y) => { const a = abs(x * 0.8 + y * 0.6), p = -x * 0.6 + y * 0.8; return (a < 1.8 && abs(p) < 8) || Math.hypot(a - 2, abs(p) - 8) < 2.4 ? (L > 0 ? "A" : "C") : abs(x * 0.7 - y * 0.7 + 3) < 1.3 && r < 9 ? "F" : null })
sprite("_k_paus", { w: 260, h: 170 }, (c) => {
  const A = 0.3, ca = cos(A), sa = sin(A)
  const key = (u, v) => {
    const a = abs(v), sh = v > 0 ? "C" : "A"
    if (u > 56 && u < 118) { // tengkorak
      const t = (u - 56) / 62, W = 19 * (1 - t) ** 0.7 + 2.5
      if (Math.hypot(u - 66, a - 11) < 3.6) return "k"
      if (a < W) return a > W - 1.8 ? "F" : t > 0.25 && a < 1.2 ? "F" : t > 0.3 && a > W * 0.45 && a < W * 0.62 ? null : sh
      if (a < W + 5 && a > W + 2 && t > 0.06) return "C" // rahang
      return
    }
    if (u > -112 && u <= 56) {
      const w = 5.5 - 3.6 * clamp((-u - 10) / 100, 0, 1), m = (u + 200) % 9
      if (a < w && m < 6.6) return a > w - 1.2 ? "F" : m < 1 ? "F" : sh
      if (a >= w && a < w + 5 && m > 2 && m < 4) return "C"
    }
    if (u > -34 && u < 52) { const L = 40 * sqrt(Math.max(0, 1 - ((u - 14) / 52) ** 2)), k = (u + 200 + a * a * 0.012 + a * 0.12) % 13; if (a > 5 && a < L && k < 3.2 && hash(Math.floor((u + 200 + a * a * 0.012 + a * 0.12) / 13), v > 0 ? 1 : 2, 9) > 0.12) return k < 1 || k > 2.6 ? "F" : sh }
  }
  for (let y = 0; y < 170; y++) for (let x = 0; x < 260; x++) { const dx = x - 130, dy = y - 85, k = key(dx * ca + dy * sa, -dx * sa + dy * ca); if (k) c.px(x, y, k) }
})
// bangkai kapal, tampak atas, miring
sprite("_k_kapal", { w: 200, h: 130 }, (c) => {
  const A = -0.38, ca = cos(A), sa = sin(A)
  const key = (u, v) => {
    const a = abs(v), W = u > 30 ? 27 * sqrt(Math.max(0, 1 - ((u - 30) / 58) ** 2)) : 27 - 7 * clamp((-u - 40) / 45, 0, 1), hole = fbm((u + 200) / 17, (v + 200) / 13, 31)
    if (u < -84 || u > 88 || a > W) return
    if (a > W - 3.2 || u < -81) return hole > 0.66 ? null : a > W - 1.3 || u < -83 ? "B" : v < 0 ? "X" : "x"
    if (abs(u) < 0.8 + 3 * (a < 4)) return a < 4 ? "B" : null
    if (((u + 200) % 13) < 2.4 && hole > 0.5) return ((u + 200) % 13) < 1.2 ? "B" : "x"
    if (hole > 0.5) return null
    if (((v + 200) % 6) < 1 || (((u + 200 + Math.floor((v + 200) / 6) * 17) % 34) < 1)) return "B"
    return hash(Math.floor((v + 200) / 6), Math.floor((u + 200 + Math.floor((v + 200) / 6) * 17) / 34), 4) > 0.5 ? "X" : "x"
  }
  for (let y = 0; y < 130; y++) for (let x = 0; x < 200; x++) { const dx = x - 100, dy = y - 65, k = key(dx * ca + dy * sa, -dx * sa + dy * ca); if (k) c.px(x, y, k) }
})
// lamun bergoyang, 6 frame
{
  const N = []
  for (let f = 0; f < 6; f++) {
    N.push("_lamun" + f)
    sprite("_lamun" + f, { w: 26, h: 26, outline: "k" }, (c) => {
      const g = c.rng(9)
      for (let i = 0; i < 12; i++) {
        const th = i / 12 * TAU + g() * 0.4, len = 7 + g() * 5; let x = 13 + cos(th) * 1.5, y = 13 + sin(th) * 1.5
        for (let j = 0; j < len; j++) { const b = th + sin(f / 6 * TAU + j * 0.45 + i) * 0.55 * j / len; x += cos(b); y += sin(b); c.px(Math.round(x), Math.round(y), j > len - 3 ? "a" : i % 2 ? "m" : "M"); if (j < len - 4) c.px(Math.round(x) + 1, Math.round(y), i % 2 ? "m" : "M") }
      }
    })
  }
  sheet("lamun", N, { cols: 6, pad: 0 })
}

// --- arena ------------------------------------------------------------------------
const W = 576, H = 432
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 }
const sm = (t) => t * t * (3 - 2 * t)
const vn = (x, y, s) => { const X = Math.floor(x), Y = Math.floor(y), a = sm(x - X), b = sm(y - Y); return (hash(X, Y, s) * (1 - a) + hash(X + 1, Y, s) * a) * (1 - b) + (hash(X, Y + 1, s) * (1 - a) + hash(X + 1, Y + 1, s) * a) * b }
const fbm = (x, y, s) => vn(x, y, s) * 0.62 + vn(x * 2.1, y * 2.1, s + 9) * 0.26 + vn(x * 4.3, y * 4.3, s + 19) * 0.12
// jarak ke tepi arena (positif = di dalam), kotak membulat 44px dari tepi gambar
const rim = (x, y) => { const r = 90, qx = abs(x - W / 2) - (W / 2 - 44 - r), qy = abs(y - H / 2) - (H / 2 - 44 - r); return r - (Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0)) }
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
function arena(name, o) {
  const KARANG = [], HIAS = []
  let s = o.seed; const rnd = () => hash(s++, 77, 5)
  const put = (n, x, y, gap) => { const r = SIZE[n]; if (KARANG.some((k) => Math.hypot(k[1] - x, k[2] - y) < (k[3] + r) * gap)) return; const w = o.sw[n]; KARANG.push([n, Math.round(x), Math.round(y), r, w && w[Math.floor(rnd() * w.length)], ["x", "y", "xy", undefined][Math.floor(rnd() * 4)]]) }
  for (const [n, x, y, w] of o.batu) KARANG.push([n, x, y, SIZE[n], w, undefined])
  for (let t = 0; t < 5000; t++) { const x = rnd() * W, y = rnd() * H, d = rim(x, y); if (d > 0 || d < -27) continue; put(o.kinds[Math.floor(rnd() * o.kinds.length)], x, y, t < 2500 ? 0.86 : 0.78) }
  KARANG.sort((a, b) => a[3] - b[3])
  for (let t = 0; t < o.hias; t++) { const x = 60 + rnd() * (W - 120), y = 60 + rnd() * (H - 120); if (rim(x, y) > 18 && !KARANG.some((k) => Math.hypot(k[1] - x, k[2] - y) < k[3] + 16)) HIAS.push([["bintanglaut", "kerang", "kerang", "kerang"][t % 4], Math.round(x), Math.round(y)]) }
  const nyala = KARANG.filter((k) => ["kristal", "cambuk", "cerobong", "cacing", "telur"].includes(k[0])).map((k) => [k[1], k[2], { cambuk: 0, kristal: 1, cerobong: 2, cacing: 3, telur: 4 }[k[0]]])
  if (nyala.length) console.log("NYALA " + name + " " + JSON.stringify(nyala))
  scene(name, { w: W, h: H, bg: "0", swap: o.swap || {} },
    layer("dasar", (c) => {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const d = rim(x, y) + (fbm(x / 26, y / 26, 3 + o.seed) - 0.5) * 26, b = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16
        if (d < -26) { c.px(x, y, d < -40 + b * 10 ? "0" : "1"); continue }
        if (d < 2) { c.px(x, y, d < -14 + b * 6 ? "1" : "2"); continue }
        const f = fbm(x / 95, y / 80, 6 + o.seed) + clamp((d - 4) / 60, 0, 1) * 0.34
        let i = clamp(Math.floor(f * 4.6 + 0.55 + (b - 0.5) * 0.35), 2, 5)
        const rp = y + 5 * sin(x / 21 + fbm(x / 50, y / 50, 5) * 7) + fbm(x / 40, y / 40, 11) * 26
        const m = ((rp % 13) + 13) % 13, on = fbm(x / 34, y / 22, 21)
        if (on > 0.52) { if (m < 1.1) i = Math.min(6, i + 1); else if (m < 2.3) i = Math.max(2, i - 1) }
        // retakan lava
        if (o.lava) { const q = abs(fbm(x / 62, y / 62, 91) - 0.5), z = fbm(x / 120, y / 120, 55); if (z > 0.46 && q < 0.0135 && d > 8) { c.px(x, y, q < 0.004 ? "Y" : q < 0.0085 ? "r" : "R"); continue } if (z > 0.44 && q < 0.032 && d > 6) i = 2 }
        c.px(x, y, "" + i)
      }
    }),
    ...(o.paus ? [layer("bayang_paus", { shade: { 6: "4", 5: "3", 4: "3", 3: "2", 2: "1" } }, (c) => c.stamp("_k_paus", o.paus[0] + 5, o.paus[1] + 8)), layer("paus", (c) => c.stamp("_k_paus", ...o.paus))] : []),
    ...(o.kapal ? [layer("bayang_kapal", { shade: { 6: "4", 5: "3", 4: "3", 3: "2", 2: "1" } }, (c) => c.stamp("_k_kapal", o.kapal[0] + 5, o.kapal[1] + 8)), layer("kapal", (c) => c.stamp("_k_kapal", ...o.kapal))] : []),
    layer("bayang", { shade: { 6: "4", 5: "3", 4: "3", 3: "2", 2: "1", 1: "0" } }, (c) => { for (const [n, x, y, r] of KARANG) c.circ(x + 4, y + 6, r, "k") }),
    layer("hiasan", (c) => { for (const [n, x, y] of HIAS) c.stamp("_k_" + n, x, y) }),
    layer("karang", (c) => { for (const [n, x, y, r, w, fl] of KARANG) c.stamp("_k_" + n, x - r - 1, y - r - 1, { swap: w || {}, flip: fl }) }),
  )
}
var SIZE = { otak: 15, otak_s: 10, meja: 18, cabang: 17, anemon: 11, tabung: 12, batu: 14, batu_s: 8, kristal: 12, cambuk: 14, cerobong: 16, cacing: 12, telur: 12, tulang: 11 }
// Batu besar di tengah juga jadi penghalang di game (daftar ROCKS di game.js harus sama).
arena("arena_siang", {
  seed: 1, hias: 18, batu: [["otak", 176, 146], ["meja", 408, 136, { y: "p", E: "q", Y: "P" }], ["cabang", 168, 296, { v: "P", l: "p", q: "w" }], ["batu", 398, 290]],
  kinds: ["otak", "meja", "cabang", "tabung", "batu", "otak_s", "anemon", "batu_s", "cabang", "otak"],
  sw: { cabang: [{}, { v: "P", l: "p", q: "w" }, { v: "M", l: "m", q: "a" }], otak: [{}, { r: "v", o: "l", R: "V" }, { r: "Y", o: "y", R: "e" }], meja: [{}, { y: "p", E: "q", Y: "P" }, { y: "c", E: "s", Y: "b" }], otak_s: [{}, { P: "m", p: "a", q: "E" }] },
})
const BIRU = { 0: "#070c2c", 1: "#101c4c", 2: "#1b3170", 3: "#284b90", 4: "#3866aa", 5: "#5288c2", 6: "#7db1da" }
const DALAM = {
  seed: 40, hias: 6, kapal: [192, 146], batu: [["batu", 120, 130], ["kristal", 452, 128], ["batu", 466, 300], ["cambuk", 138, 318]],
  kinds: ["batu", "batu", "batu_s", "batu_s", "tabung", "cambuk", "kristal", "cabang", "batu"],
  sw: { tabung: [{ Y: "V", y: "v", e: "z", R: "k" }, { Y: "z", y: "Z", e: "k", R: "k" }], cabang: [{ v: "z", l: "Z", q: "c" }] },
}
arena("arena_senja", { ...DALAM, swap: { ...BIRU, m: "#1f6f86", M: "#174a6e" } })
arena("arena_malam", {
  seed: 83, hias: 0, lava: true, batu: [["cerobong", 150, 142], ["batu", 424, 150], ["batu", 170, 306], ["cerobong", 410, 296]],
  kinds: ["batu", "batu", "batu_s", "batu_s", "cerobong", "cacing", "cacing", "batu"], sw: {},
  swap: { 0: "#05030a", 1: "#100a1a", 2: "#1b1229", 3: "#2a1d3c", 4: "#3a2a4f", 5: "#503b66", 6: "#6d5482", h: "#5a5070", H: "#8478a0", g: "#3c3350", G: "#241d36" },
})

arena("arena_palung", {
  seed: 131, hias: 0, paus: [155, 125], batu: [["batu", 122, 128], ["telur", 462, 118], ["batu", 448, 322], ["telur", 128, 316]],
  kinds: ["batu", "batu", "batu_s", "tulang", "tulang", "telur", "batu", "batu_s"], sw: {},
  swap: { 0: "#030205", 1: "#0b0710", 2: "#160e19", 3: "#241824", 4: "#35242f", 5: "#4b353d", 6: "#66504f", h: "#4d4650", H: "#776c74", g: "#332d38", G: "#1d1823" },
})
// hanya retakan lava, digambar redup di atas gelap
sprite("lava", { w: W, h: H }, (c) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = abs(fbm(x / 62, y / 62, 91) - 0.5); if (q < 0.0135 && fbm(x / 120, y / 120, 55) > 0.46 && rim(x, y) + (fbm(x / 26, y / 26, 86) - 0.5) * 26 > 8 && !(Math.hypot(x - 150, y - 142) < 17 || Math.hypot(x - 410, y - 296) < 17 || Math.hypot(x - 424, y - 150) < 15 || Math.hypot(x - 170, y - 306) < 15)) c.px(x, y, q < 0.004 ? "Y" : q < 0.0085 ? "r" : "R") } })

// jaring cahaya di air: ubin 96x96 tanpa sambungan, 12 frame
{
  const N = [], S = 96, pts = []
  for (let i = 0; i < 15; i++) pts.push([hash(i, 1, 2) * S, hash(i, 2, 2) * S, hash(i, 3, 2) * TAU, 4 + hash(i, 4, 2) * 6])
  for (let f = 0; f < 12; f++) {
    N.push("_kaustik" + two(f))
    sprite("_kaustik" + two(f), { w: S, h: S }, (c) => {
      const P = pts.map(([x, y, p, r]) => [x + cos(p + f / 12 * TAU) * r, y + sin(p + f / 12 * TAU) * r])
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        let a = 1e9, b = 1e9
        const X = x + 3 * sin(y / S * TAU * 2), Y = y + 3 * sin(x / S * TAU * 2)
        for (const [px_, py_] of P) { let dx = abs(X - px_) % S, dy = abs(Y - py_) % S; dx = Math.min(dx, S - dx); dy = Math.min(dy, S - dy); const d = sqrt(dx * dx + dy * dy); if (d < a) { b = a; a = d } else if (d < b) b = d }
        if (b - a < 1.5) c.px(x, y, "w")
      }
    })
  }
  sheet("kaustik", N, { cols: 6, pad: 0 })
}

// --- judul ------------------------------------------------------------------------
const L3 = { T: ["11111", "11111", "..1..", "..1..", "..1..", "..1..", "..1.."], O: [".111.", "11111", "11.11", "1...1", "11.11", "11111", ".111."], D: ["1111.", "11111", "1..11", "1...1", "1..11", "11111", "1111."], A: ["..1..", ".111.", ".111.", "11.11", "11111", "11111", "1...1"], K: ["1..11", "1.111", "1111.", "111..", "1111.", "1.111", "1..11"] }
Object.assign(L3, { S: [".1111", "11111", "11...", "11111", "...11", "11111", "1111."], W: ["1...1", "1...1", "1...1", "1.1.1", "11111", "11111", "11.11"], R: ["1111.", "11111", "1..11", "11111", "1111.", "11.11", "11.11"], F: ["11111", "11111", "11...", "1111.", "11...", "11...", "11..."], I: ["11111", "11111", "..1..", "..1..", "..1..", "11111", "11111"], N: ["1...1", "11..1", "111.1", "11111", "1.111", "1..11", "1...1"] })
const judul = (nama, kata) => sprite(nama, { w: 7 + kata.length * 33, h: 58 }, layer("huruf", (c) => {
  [...kata].forEach((ch, i) => {
    const ox = 5 + i * 33, oy = 6
    for (const [dx, dy, pass] of [[0, 5, "k"], [0, 0, "f"]])
      L3[ch].forEach((row, y) => [...row].forEach((q, x) => {
        if (q !== "1") return
        const X = ox + x * 6, Y = oy + y * 6
        if (pass === "k") c.rect(X - 2, Y - 2, 10, 15, "k")
      }))
    L3[ch].forEach((row, y) => [...row].forEach((q, x) => { if (q === "1") c.rect(ox + x * 6, oy + y * 6 + 4, 6, 6, "n") }))
    L3[ch].forEach((row, y) => [...row].forEach((q, x) => {
      if (q !== "1") return
      const X = ox + x * 6, Y = oy + y * 6, up = L3[ch][y - 1]?.[x] === "1"
      c.rect(X, Y, 6, 6, y < 2 ? "E" : y < 5 ? "y" : "Y")
      if (y === 1 || y === 4) c.dither(X, Y + 3, 6, 3, y < 2 ? "E" : "y", y < 2 ? "y" : "Y", 0.5)
      if (!up) c.hline(X, Y, 6, "w")
    }))
  })
}))
judul("judul", "TODAK")
judul("judul_portal", "SWORDFIN") // nama di versi portal (<html data-portal>)

// --- buku laut ----------------------------------------------------------------------
// bingkai halaman dan sampul: 48x48, dipotong 16 px tiap sisi (border-image)
sprite("bingkai", { w: 48, h: 48 }, (c) => {
  const put = (x, y, k) => { for (const [a, b] of [[x, y], [47 - x, y], [x, 47 - y], [47 - x, 47 - y]]) c.px(a, b, k) }
  for (let i = 9; i < 24; i++) { for (const [a, k] of [[2, "e"], [3, "e"], [6, "X"]]) { put(i, a, k); put(a, i, k) } }
  for (let i = 0; i < 3; i++) { put(22 + i, 8 + i, "Y"); put(22 + i, 10 - i, "Y"); put(8 + i, 22 + i, "Y"); put(10 - i, 22 + i, "Y") }
  // gulungan ombak di sudut
  for (let i = 0; i < 60; i++) { const t = i * 0.16, r = 1 + i * 0.105; put(Math.round(8.5 + Math.cos(t + 2.2) * r), Math.round(8.5 + Math.sin(t + 2.2) * r), "e") }
  for (const [x, y] of [[8, 8], [9, 8], [8, 9], [9, 9]]) put(x, y, "Y")
})
sprite("sampul", { w: 48, h: 48 }, (c) => {
  const put = (x, y, k) => { for (const [a, b] of [[x, y], [47 - x, y], [x, 47 - y], [47 - x, 47 - y]]) c.px(a, b, k) }
  for (let i = 0; i < 24; i++) for (const [a, k] of [[5, "Y"], [6, "y"], [9, "Y"]]) if (i > a) { put(i, a, k); put(a, i, k) }
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16 - y; x++) put(x, y, x + y > 13 ? "e" : x < 1 || y < 1 ? "E" : (x + y) % 5 === 0 ? "Y" : "y")
  for (const [x, y] of [[4, 4], [5, 4], [4, 5], [5, 5]]) put(x, y, "e")
})
sprite("lambang", { w: 96, h: 96, outline: "k" }, (c) => {
  for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
    const dx = x - 47.5, dy = y - 47.5, r = sqrt(dx * dx + dy * dy), t = Math.atan2(dy, dx), L = -dx * 0.6 - dy * 0.8
    const s4 = abs(((t / TAU * 4 + 4.5) % 1) - 0.5), s8 = abs(((t / TAU * 4 + 4) % 1) - 0.5)
    if (r < 46 && r > 30 && s4 < 0.16 * (1 - (r - 30) / 16)) c.px(x, y, L > 0 ? "E" : "y")
    else if (r < 41 && r > 30 && s8 < 0.12 * (1 - (r - 30) / 11)) c.px(x, y, "Y")
    else if (r < 34 && r > 30) c.px(x, y, r > 33 ? "e" : L > 0 ? "y" : "Y")
    else if (r <= 30) c.px(x, y, sin(y * 0.62 + sin(x * 0.2) * 2.4) > 0.9 ? "2" : r > 28 ? "0" : "1")
  }
  c.stamp("_todak_14_0", 23, 23)
})
sprite("kertas", { w: 64, h: 64 }, (c) => { for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = hash(x, y, 61), m = hash(x >> 1, y >> 1, 62); if (n > 0.9965) c.px(x, y, "C"); else if (m > 0.9) c.px(x, y, "7") } })

// --- cerita ---------------------------------------------------------------------------
{ // Mutiara Induk, 4 frame kilau
  const N = []
  for (let f = 0; f < 4; f++) { N.push("_induk" + f); sprite("_induk" + f, { w: 72, h: 72, outline: "k" }, (c) => { for (let y = 0; y < 72; y++) for (let x = 0; x < 72; x++) { const dx = x - 35.5, dy = y - 35.5, r = sqrt(dx * dx + dy * dy); if (r > 27) continue; const L = (-dx * 0.6 - dy * 0.8) / 27, b = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16, v = L + (b - 0.5) * 0.22 + 0.12 * sin(dy * 0.16 + dx * 0.05 + f / 4 * TAU); c.px(x, y, r > 25.4 && L < 0 ? "h" : v > 0.52 ? "w" : v > 0.1 ? "q" : v > -0.3 ? "s" : "H"); if (Math.hypot(dx + 10, dy + 12) < 4.6) c.px(x, y, "w") } }) }
  sheet("induk", N, { cols: 4, pad: 0 })
}
sprite("patah", { w: 44, h: 12, outline: "k" }, (c) => { for (let x = 0; x < 30; x++) { const h = 1 + Math.floor((30 - x) / 9); c.rect(x + 2, 6 - Math.floor(h / 2), 1, h, x % 9 === 4 ? "C" : "A") } c.px(1, 5, "A"); c.px(1, 7, "C"); c.line(35, 3, 41, 9, "C", 1) })
sprite("serpih", { w: 12, h: 12, outline: "k" }, poly([2, 6, 5, 1, 10, 4, 8, 10, 4, 10], "q"), poly([2, 6, 5, 1, 6, 6], "w"), line(6, 6, 8, 10, "s"))

// --- lencana 34x34 ----------------------------------------------------------------------
// bentuk menandai kelas: perunggu bundar, perak segi delapan, emas bergerigi, palung berduri
{
  const RIM = [["B", "x", "X", "7"], ["G", "h", "H", "w"], ["e", "Y", "y", "E"], ["V", "v", "l", "q"]], FIELD = { a: ["n", "b"], b: ["I", "R"], c: ["d", "M"] }
  const EDGE = [() => 15.6, (t) => 15.2 / Math.cos(((t + TAU + TAU / 16) % (TAU / 8)) - TAU / 16), (t) => 15.2 + 1.3 * cos(t * 12), (t) => 13.4 + 3.4 * abs(cos(t * 4)) ** 5]
  // kanvas kecil 20x20 untuk gambar di tengah lencana
  const pen = () => { const M = {}, o = { M,
    px: (x, y, k) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x > 19 || y > 19) return; if (k === "_") delete M[x + "," + y]; else M[x + "," + y] = k },
    rect: (x, y, w, h, k) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) o.px(x + i, y + j, k) },
    oval: (x, y, a, b, k) => { for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) if (((i - x) / a) ** 2 + ((j - y) / b) ** 2 <= 1) o.px(i, j, k) },
    disc: (x, y, r, k) => o.oval(x, y, r, r, k),
    line: (x, y, X, Y, k, w = 1) => { const n = Math.ceil(Math.hypot(X - x, Y - y) * 2) || 1; for (let i = 0; i <= n; i++) o.rect(Math.round(x + (X - x) * i / n), Math.round(y + (Y - y) * i / n), w, w, k) },
    poly: (p, k) => { for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) { let c = false; for (let a = 0, b = p.length - 2; a < p.length; b = a, a += 2) if ((p[a + 1] > j + 0.5) !== (p[b + 1] > j + 0.5) && i + 0.5 < (p[b] - p[a]) * (j + 0.5 - p[a + 1]) / (p[b + 1] - p[a + 1]) + p[a]) c = !c; if (c) o.px(i, j, k) } } }; return o }
  const heart = (o, x, y, r, k, K) => { o.disc(x - r * 0.52, y, r * 0.62, k); o.disc(x + r * 0.52, y, r * 0.62, k); o.poly([x - r * 1.1 + 0.5, y + 1, x + r * 1.1 + 0.5, y + 1, x + 0.5, y + r * 1.5], k); o.px(x - r * 0.6, y - 1, "w"); o.px(x - r * 0.6 - 1, y, "w"); if (K) for (let j = 0; j < 20; j++) for (let i = Math.round(x + r * 0.45); i < 20; i++) if (o.M[i + "," + j] === k) o.px(i, j, K) }
  const hammer = (o, a, b, c) => { o.poly([1, 2, 19, 2, 19, 6, 12, 8, 8, 8, 1, 6], a); o.rect(8, 7, 4, 7, a); o.poly([8, 8, 2, 13, 8, 12], b); o.poly([12, 8, 18, 13, 12, 12], b); o.poly([9, 13, 11, 13, 14, 19, 10, 16, 6, 19], b); o.rect(2, 2, 16, 1, c); o.rect(9, 7, 1, 7, c); o.rect(1, 4, 2, 2, "y"); o.rect(17, 4, 2, 2, "y") }
  const wave = (o, y, a, b) => { for (let x = 0; x < 20; x++) { const h = Math.round(y + 2.2 * sin(x * 0.62)); o.rect(x, h, 1, 4, a); o.px(x, h, b) } }
  const fishy = (o, x, y, k, K) => { o.oval(x, y, 3.2, 2.3, k); o.poly([x - 2, y, x - 6, y - 3, x - 6, y + 3], K); o.px(x + 1, y - 1, "w") }
  const EM = [
    ["a", 0, (o) => { o.disc(9.5, 12.5, 6, "c"); o.poly([9.8, 0, 15, 10, 4.6, 10], "c"); o.disc(9.5, 13.5, 4, "b"); o.line(6, 11, 7, 8, "w"); o.px(6, 12, "w") }],
    ["a", 0, (o) => hammer(o, "h", "g", "H")],
    ["a", 1, (o) => { for (let i = 0; i < 5; i++) o.line(5 + i * 2.2, 11, 2 + i * 3.8, 18 - (i % 2) * 2, "l", 1.5); o.oval(9.5, 7, 5, 7, "v"); o.poly([9.5, 0, 16, 6, 3, 6], "v"); o.oval(8, 6, 2, 5, "l"); o.rect(6, 9, 2, 2, "y"); o.rect(11, 9, 2, 2, "y") }],
    ["a", 1, (o) => { o.line(17, 17, 17, 6, "J", 2); o.line(17, 6, 12, 2, "J", 2); o.line(12, 2, 8, 4, "J", 1); o.disc(7, 9, 5.4, "D"); o.disc(7, 9, 4, "t"); o.disc(6, 8, 1.6, "w"); for (let i = 0; i < 4; i++) o.poly([2 + i * 4, 19, 6 + i * 4, 19, 4 + i * 4, 15], "A") }],
    ["a", 2, (o) => { for (let i = 0; i < 8; i++) { const b = i / 8 * TAU; o.line(9.5 + cos(b) * 7.5, 9.5 + sin(b) * 7.5, 9.5 + cos(b) * 9.5, 9.5 + sin(b) * 9.5, "y") } o.disc(9.5, 9.5, 6, "s"); o.disc(8.8, 8.8, 5, "q"); o.disc(7.5, 7.5, 2.2, "w") }],
    ["a", 3, (o) => { o.disc(9.5, 3, 3, "H"); o.disc(9.5, 3, 1.2, "_"); o.rect(9, 5, 2, 13, "H"); o.rect(5, 7, 10, 2, "H"); for (let b = 0.1; b < Math.PI; b += 0.05) { o.px(9.5 + cos(b) * 8, 9.5 + sin(b) * 8.5, "h"); o.px(9.5 + cos(b) * 7, 9.5 + sin(b) * 7.5, "H") } o.poly([0, 12, 5, 11, 2, 7], "H"); o.poly([20, 12, 15, 11, 18, 7], "h") }],
    ["a", 1, (o) => { wave(o, 4, "s", "w"); wave(o, 9, "c", "s"); wave(o, 14, "2", "4") }],
    ["a", 2, (o) => { o.poly([3, 1, 6.5, 5, 10, 0, 13.5, 5, 17, 1, 16, 9, 4, 9], "y"); o.rect(4, 8, 12, 1, "Y"); o.px(10, 5, "r"); wave(o, 11, "c", "w"); wave(o, 15, "2", "4") }],
    ["b", 0, (o) => { o.line(2, 17, 8, 11, "b", 4); o.line(9, 9, 18, 0, "w", 2); o.line(10, 10, 19, 1, "s", 1); o.disc(16, 4, 2, "r"); o.px(18, 8, "r"); o.px(18, 9, "r"); o.px(15, 8, "r"); o.px(3, 16, "c"); o.px(5, 14, "c") }],
    ["b", 2, (o) => { o.disc(9.5, 8, 7.2, "A"); o.rect(6, 12, 8, 6, "A"); o.disc(6.5, 8.5, 2.2, "k"); o.disc(12.5, 8.5, 2.2, "k"); o.rect(9, 11, 2, 2, "k"); for (let i = 0; i < 3; i++) o.rect(7 + i * 2.5, 15, 1, 3, "k"); o.px(6, 8, "r"); o.px(12, 8, "r"); o.line(4, 4, 7, 2, "w") }],
    ["b", 0, (o) => { o.line(1, 18, 18, 1, "s", 1); for (const [p, k] of [[5.5, "r"], [9.7, "o"], [14, "r"]]) o.disc(p, 19.3 - p, 2.6, k); o.px(5, 13, "w"); o.px(9, 9, "w"); o.px(13, 4, "w") }],
    ["b", 1, (o) => { for (const [d, e] of [[0, -4], [4, 1]]) { o.line(d, 18 + e, 15 + d, 3 + e, "s", 1); for (const [p, k] of [[3.5, "r"], [7.5, "y"], [11.5, "l"]]) o.disc(p + d, 18.5 - p + e, 2.3, k) } }],
    ["b", 1, (o) => { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) o.line(9.5 + s * 5, 12 + i, 9.5 + s * 9, 13 + i * 2.6, "L"); o.line(9.5 + s * 4, 10, 9.5 + s * 7, 6, "r", 1); o.disc(9.5 + s * 7, 4, 3, "r"); o.poly([9.5 + s * 7, 4, 9.5 + s * 5, 0, 9.5 + s * 9, 0], "_") } o.oval(9.5, 12, 6.5, 4.6, "r"); o.oval(9.5, 11, 4.5, 2.4, "o"); o.rect(7, 13, 1, 2, "k"); o.rect(12, 13, 1, 2, "k") }],
    ["b", 2, (o) => { o.line(10, 0, 10, 4, "H"); o.disc(10, 10, 6.4, "D"); o.disc(10, 10, 5, "t"); o.disc(8.4, 8.4, 1.8, "w"); o.line(6.5, 10.5, 9, 13, "k", 1.4); o.line(9, 13, 14, 7, "k", 1.4) }],
    ["b", 1, (o) => { o.poly([5, 10, 0, 5, 0, 15], "Y"); for (let i = 0; i < 11; i++) { const b = -2.5 + i / 10 * 5; o.line(11 + cos(b) * 6, 10 + sin(b) * 6, 11 + cos(b) * 8.6, 10 + sin(b) * 8.6, "w") } o.disc(11, 10, 6.6, "y"); o.oval(11, 13, 5, 3.4, "E"); o.oval(10, 6, 3, 1.4, "Y"); o.rect(12, 7, 4, 4, "w"); o.rect(14, 8, 2, 2, "k"); o.rect(16, 12, 2, 2, "k"); o.poly([6, 9, 10, 10, 6, 13], "Y") }],
    ["b", 2, (o) => hammer(o, "r", "R", "o")],
    ["c", 2, (o) => { heart(o, 9.5, 6.5, 7.6, "o", "r"); o.line(10, 3, 8, 7, "k"); o.line(8, 7, 11, 10, "k"); o.line(11, 10, 9, 14, "k"); o.line(9, 14, 10, 17, "k") }],
    ["c", 1, (o) => { o.disc(9.5, 9.5, 9, "c"); o.disc(9.5, 9.5, 7.8, "b"); o.line(4, 6, 7, 3, "w"); o.px(3, 8, "w"); o.line(5, 14, 10, 9, "s", 2); o.line(11, 8, 15, 4, "w"); o.poly([3, 13, 7, 13, 7, 17], "y") }],
    ["c", 1, (o) => { heart(o, 9.5, 7, 4.4, "r"); for (const [x, y, X, Y] of [[1, 9, 3, 9], [16, 9, 18, 9], [3, 2, 4, 3], [16, 2, 15, 3], [3, 16, 4, 15], [16, 16, 15, 15]]) o.line(x, y, X, Y, "y") }],
    ["c", 3, (o) => { o.oval(9.5, 10, 9, 6, "q"); o.disc(9.5, 10, 5, "l"); o.disc(9.5, 10, 3.4, "v"); o.rect(9, 6, 2, 9, "k"); o.px(7, 8, "w"); for (const x of [3, 9, 15]) o.line(x + 0.5, 0, x + 0.5, 2, "l") }],
    ["c", 0, (o) => { for (let i = 0; i < 3; i++) o.poly([9.8, i * 6, 17, i * 6 + 6, 17, i * 6 + 8.6, 9.8, i * 6 + 4, 2.6, i * 6 + 8.6, 2.6, i * 6 + 6], ["E", "y", "Y"][i]) }],
    ["c", 1, (o) => { o.poly([0, 4, 9.5, 6, 9.5, 18, 0, 16], "A"); o.poly([10.5, 6, 20, 4, 20, 16, 10.5, 18], "A"); o.rect(9, 5, 2, 13, "C"); for (let i = 0; i < 3; i++) { o.line(2, 7 + i * 3, 7, 8 + i * 3, "F"); o.line(12, 8 + i * 3, 17, 7 + i * 3, "F") } o.rect(14, 1, 3, 7, "r") }],
    ["c", 0, (o) => { o.poly([1, 3, 19, 3, 19, 14, 9, 14, 5, 19, 5, 14, 1, 14], "6"); o.disc(6, 8.5, 1.3, "b"); o.disc(10, 8.5, 1.3, "b"); o.disc(14, 8.5, 1.3, "b") }],
    ["c", 0, (o) => { o.line(4, 10, 14, 10, "A"); for (let i = 0; i < 3; i++) o.line(6 + i * 3, 6, 6 + i * 3, 14, "A"); o.poly([4.5, 10, 0, 5, 0, 16], "A"); o.disc(15.5, 10, 4, "A"); o.disc(16, 9, 1.2, "k"); o.line(15, 12, 18, 12, "k") }],
  ]
  const N = []
  EM.forEach(([f, tier, draw], id) => {
    const n = "_len_" + two(id); N.push(n); const o = pen(); draw(o)
    sprite(n, { w: 34, h: 34 }, (c) => {
      const T = RIM[tier], F = FIELD[f]
      const at = (x, y) => { const dx = x - 16.5, dy = y - 16.5, r = Math.hypot(dx, dy); return [r - EDGE[tier](Math.atan2(dy, dx)), dx, dy, r] }
      for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) {
        const [d, dx, dy, r] = at(x, y); if (d > 0.6) continue
        const L = (-dx * 0.55 - dy * 0.83) / (r || 1)
        if (d > -0.6) c.px(x, y, "k")
        else if (r > 12.2) c.px(x, y, L > 0.62 ? T[3] : L > -0.1 ? T[2] : L > -0.75 ? T[1] : T[0])
        else if (r > 11.2) c.px(x, y, "k")
        else c.px(x, y, (y < 13 || (y < 17 && (x + y) % 2)) ? F[1] : F[0])
      }
      const M = o.M, has = (x, y) => M[x + "," + y]
      for (let y = -1; y < 21; y++) for (let x = -1; x < 21; x++) if (!has(x, y) && (has(x - 1, y) || has(x + 1, y) || has(x, y - 1) || has(x, y + 1))) c.px(x + 7, y + 7, "k")
      for (const q in M) { const [x, y] = q.split(",").map(Number); c.px(x + 7, y + 7, M[q]) }
    })
  })
  sheet("lencana", N, { cols: 24, pad: 0 })
}

// --- logo 72x72: todak menembus Mutiara Induk ------------------------------------------------
{
  const P0 = [16, 55.5], P1 = [27.5, 34.5], P2 = [48.5, 23] // lengkung punggung: pangkal ekor, tengah, moncong
  const B = (t) => [0, 1].map((i) => (1 - t) ** 2 * P0[i] + 2 * t * (1 - t) * P1[i] + t * t * P2[i])
  const D = (t) => { const x = [0, 1].map((i) => 2 * (1 - t) * (P1[i] - P0[i]) + 2 * t * (P2[i] - P1[i])), l = Math.hypot(...x); return [x[0] / l, x[1] / l] }
  const near = (x, y) => { let b = [1e9, 0]; for (let i = 0; i <= 160; i++) { const t = i / 160, [a, c] = B(t), d = (a - x) ** 2 + (c - y) ** 2; if (d < b[0]) b = [d, t] } const t = b[1], [a, c] = B(t), [dx, dy] = D(t); return [t, (x - a) * -dy + (y - c) * dx, (x - a) * dx + (y - c) * dy] } // t, jarak samping (minus = punggung), lebih ke depan
  const W = (t) => 1.7 + 6.4 * sin(Math.PI * clamp(t * 0.93 + 0.03, 0, 1) ** 1.25) ** 0.9
  const inPoly = (p, x, y) => { let c = false; for (let a = 0, b = p.length - 1; a < p.length; b = a++) if ((p[a][1] > y) !== (p[b][1] > y) && x < (p[b][0] - p[a][0]) * (y - p[a][1]) / (p[b][1] - p[a][1]) + p[a][0]) c = !c; return c }
  const local = (t, u, v) => { const [x, y] = B(t), [dx, dy] = D(t); return [x + dx * u - dy * v, y + dy * u + dx * v] }
  const dorsal = [local(0.72, 2, -5), local(0.66, -2, -11), local(0.56, -5, -17.5), local(0.545, -3.5, -12), local(0.5, -2, -9), local(0.36, 0, -6)]
  const tail = [local(0, 5, -1), local(0, 0, -5), local(0, -3.5, -12.5), local(0, -5.5, -12), local(0, -4.8, -5), local(0, -3.2, 0), local(0, -5.5, 5), local(0, -7.5, 11.5), local(0, -5.5, 12.5), local(0, 0, 5.5), local(0, 5, 1)]
  const chest = [local(0.72, 2, 4), local(0.58, -2, 14.5), local(0.55, -1, 13), local(0.58, 0, 5)]
  const anal = [local(0.27, 2, 3), local(0.17, -2, 9.5), local(0.16, 0, 3)]
  const fish = (x, y) => {
    const [t, v, u] = near(x, y), w = W(t)
    if (t >= 0.995 && u > 0) { const e = 23.5 - u, h = 0.45 + e * 0.066 + Math.max(0, e - 18.5) * 0.2; return e > 0 && abs(v) < h ? (v < 0.1 ? "w" : "s") : null }
    if (inPoly(chest, x, y)) return x + y > 78 ? "Y" : "y"
    if (abs(v) < w && !(t <= 0.005 && u < -1)) { const q = v / w; if (t > 0.86 && t < 0.93 && q > -0.42 && q < 0.02) return "k"; if (t > 0.84 && t < 0.95 && q > -0.62 && q < 0.2) return "w"; return q < -0.62 ? "c" : q < 0.02 ? "b" : q < 0.22 ? "n" : q < 0.62 ? "s" : "w" }
    if (inPoly(dorsal, x, y)) return v > -8.5 && t < 0.62 ? "Y" : "y"
    if (inPoly(tail, x, y)) return v > 0 ? "n" : "b"
    if (inPoly(anal, x, y)) return "Y"
    return null
  }
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  const draw = (disc) => (c) => {
    const F = []; for (let y = 0; y < 72; y++) for (let x = 0; x < 72; x++) F.push(fish(x + 0.5, y + 0.5)); const at = (x, y) => x >= 0 && y >= 0 && x < 72 && y < 72 && F[y * 72 + x]
    for (let y = 0; y < 72; y++) for (let x = 0; x < 72; x++) {
      const dx = x - 34.5, dy = y - 36.5, r = Math.hypot(dx, dy), b = (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16, L = (-dx * 0.5 - dy * 0.86) / (r || 1), k = at(x, y)
      if (k) { c.px(x, y, k); continue }
      let edge = false; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (at(x + i, y + j)) edge = true
      if (edge) { c.px(x, y, "k"); continue }
      if (!disc || r > 33.5) continue
      if (r > 32.3) c.px(x, y, "k")
      else if (r > 29) c.px(x, y, L > 0.55 ? "E" : L > -0.35 ? "y" : L > -0.8 ? "Y" : "e")
      else if (r > 27.8) c.px(x, y, "k")
      else if (r < 17.5) { const g = (-dx * 0.6 - dy * 0.8) / 17.5; c.px(x, y, g + (b - 0.5) * 0.2 > 0.45 ? "w" : g + (b - 0.5) * 0.25 > -0.2 ? "q" : g + (b - 0.5) * 0.25 > -0.68 ? "s" : "H") }
      else { const g = (dy + 28) / 56 + (b - 0.5) * 0.16 - clamp((23 - r) / 5.5, 0, 1) * 0.34; c.px(x, y, g < 0.14 ? "3" : g < 0.36 ? "2" : g < 0.6 ? "1" : g < 0.84 ? "0" : "n") }
    }
  }
  sprite("logo", { w: 72, h: 72 }, draw(true)); sprite("logo_ikan", { w: 72, h: 72 }, draw(false))
}
