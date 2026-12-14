interface Ring {
  width: number
  height: number
  x: number
  y: number
  radius: number
  cell: number
  band: number
  colours: { base: string; mid: string; gold: string }
}

/** Traces an eight-point star (khatam): two squares, one turned 45 degrees. */
function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, turn: number) {
  const inner = r * 0.765
  ctx.beginPath()
  for (let i = 0; i < 16; i++) {
    const a = turn + (i * Math.PI) / 8
    const d = i % 2 ? inner : r
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d)
  }
  ctx.closePath()
}

/** Draws a ring of stars that grow and shrink as the light passes over them. */
export function drawStarRing(ctx: CanvasRenderingContext2D, ring: Ring) {
  const { width, height, x, y, radius, cell, band, colours } = ring
  ctx.clearRect(0, 0, width, height)
  ctx.lineWidth = 1.5
  const stars: { x: number; y: number; size: number; odd: boolean }[] = []
  for (let row = 0; row * cell <= height + cell; row++) {
    for (let col = 0; col * cell <= width + cell; col++) {
      const cx = col * cell
      const cy = row * cell
      const off = Math.abs(Math.hypot(cx - x, cy - y) - radius) / band
      // Full size near the front so neighbouring stars overlap and hide the seam.
      if (off < 1) stars.push({ x: cx, y: cy, size: Math.min(1, (1 - off) * 1.5), odd: (row + col) % 2 === 1 })
    }
  }
  // Fills first, then gold, so overlapping neighbours never cut into the line work.
  for (const s of stars) {
    star(ctx, s.x, s.y, cell * 0.96 * s.size, (1 - s.size) * Math.PI * 0.5)
    ctx.fillStyle = colours.base
    ctx.fill()
  }
  ctx.strokeStyle = colours.gold
  for (const s of stars) {
    star(ctx, s.x, s.y, cell * 0.54 * s.size, (1 - s.size) * Math.PI * 0.5)
    ctx.fillStyle = colours.mid
    ctx.fill()
    ctx.stroke()
    star(ctx, s.x, s.y, cell * 0.3 * s.size, (1 - s.size) * -Math.PI)
    ctx.fillStyle = s.odd ? colours.gold : colours.base
    ctx.fill()
    ctx.stroke()
  }
}
