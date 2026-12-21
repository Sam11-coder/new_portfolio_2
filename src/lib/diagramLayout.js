// Turns a diagram from data/diagrams.js into boxes, groups and arrow paths for one layout
// ('wide' for desktop, 'narrow' for phones). All diagrams share these sizes so they look like a set.

const SIZES = {
  wide: { boxW: 160, boxH: 80, colGap: 56, rowGap: 40, groupPad: 14 },
  // Narrower boxes on phones so two columns still leave room for a readable arrow between them
  narrow: { boxW: 148, boxH: 80, colGap: 32, rowGap: 64, groupPad: 10 },
}
const LABEL_BAND = 24 // room above a group's boxes for its label
const HEAD = 7 // arrowhead length
const MARGIN = 2 // keeps the outer strokes from being clipped

const near = (a, b) => Math.abs(a - b) < 0.5

function pick(option, mode) {
  return option && typeof option === 'object' ? option[mode] : option
}

// Points for an arrow from box a to box b. Arrows only run straight across or straight up and
// down, turning at right angles, like a hand-drawn system diagram.
function routeArrow(a, b, kind, leaving, entering) {
  const right = b.cx > a.cx
  const down = b.cy > a.cy

  switch (kind) {
    case 'h':
      return [[right ? a.right : a.left, a.cy], [right ? b.left : b.right, b.cy]]
    case 'v':
      return [[a.cx, down ? a.bottom : a.top], [b.cx, down ? b.top : b.bottom]]
    case 'hv':
      return [[right ? a.right : a.left, a.cy], [b.cx, a.cy], [b.cx, down ? b.top : b.bottom]]
    case 'vh':
      return [[a.cx, down ? a.bottom : a.top], [a.cx, b.cy], [right ? b.left : b.right, b.cy]]
    case 'hvh': {
      // Turn halfway through the free space between the boxes (or the group borders they sit in)
      const x1 = right ? a.right : a.left
      const x2 = right ? b.left : b.right
      const start = leaving ? (right ? leaving.right : leaving.left) : x1
      const end = entering ? (right ? entering.left : entering.right) : x2
      const turn = (start + end) / 2
      return [[x1, a.cy], [turn, a.cy], [turn, b.cy], [x2, b.cy]]
    }
    default: {
      // 'vhv'
      const y1 = down ? a.bottom : a.top
      const y2 = down ? b.top : b.bottom
      const start = leaving ? (down ? leaving.bottom : leaving.top) : y1
      const end = entering ? (down ? entering.top : entering.bottom) : y2
      const turn = (start + end) / 2
      return [[a.cx, y1], [a.cx, turn], [b.cx, turn], [b.cx, y2]]
    }
  }
}

function autoKind(a, b) {
  if (near(a.cy, b.cy)) return 'h'
  if (near(a.cx, b.cx)) return 'v'
  const sideBySide = a.right <= b.left || b.right <= a.left
  return sideBySide ? 'hvh' : 'vhv'
}

// Arrowhead triangle at the end of the segment from -> to
function head(from, to) {
  const [x, y] = to
  const dx = Math.sign(to[0] - from[0])
  const dy = Math.sign(to[1] - from[1])
  const bx = x - dx * HEAD
  const by = y - dy * HEAD
  const w = HEAD * 0.55
  return `M${x},${y} L${bx - dy * w},${by + dx * w} L${bx + dy * w},${by - dx * w} Z`
}

// Pulls an end of the line back so it stops inside the arrowhead instead of poking out of its tip
function shorten(from, to) {
  const dx = Math.sign(to[0] - from[0])
  const dy = Math.sign(to[1] - from[1])
  return [to[0] - dx * (HEAD - 1), to[1] - dy * (HEAD - 1)]
}

export function layoutDiagram(diagram, mode) {
  const { boxW, boxH, colGap, rowGap, groupPad } = SIZES[mode]
  const place = diagram[mode]

  const boxes = diagram.nodes.map((node) => {
    const [col, row] = place[node.id]
    const x = col * (boxW + colGap)
    const y = row * (boxH + rowGap)
    return {
      ...node,
      x,
      y,
      w: boxW,
      h: boxH,
      left: x,
      right: x + boxW,
      top: y,
      bottom: y + boxH,
      cx: x + boxW / 2,
      cy: y + boxH / 2,
    }
  })
  const byId = Object.fromEntries(boxes.map((b) => [b.id, b]))

  const groups = (diagram.groups ?? []).map((group) => {
    const members = group.nodes.map((id) => byId[id])
    return {
      label: pick(group.label, mode),
      nodes: group.nodes,
      labelAlign: pick(group.labelAlign, mode) ?? 'left',
      left: Math.min(...members.map((b) => b.left)) - groupPad,
      right: Math.max(...members.map((b) => b.right)) + groupPad,
      top: Math.min(...members.map((b) => b.top)) - groupPad - LABEL_BAND,
      bottom: Math.max(...members.map((b) => b.bottom)) + groupPad,
    }
  })
  const groupOf = (id) => groups.find((g) => g.nodes.includes(id))

  const arrows = diagram.arrows.map((arrow) => {
    const a = byId[arrow.from]
    const b = byId[arrow.to]
    const kind = pick(arrow.route, mode) ?? autoKind(a, b)
    const ga = groupOf(a.id)
    const gb = groupOf(b.id)
    const points = routeArrow(a, b, kind, ga !== gb ? ga : null, ga !== gb ? gb : null)

    const n = points.length
    const heads = [head(points[n - 2], points[n - 1])]
    const line = [...points]
    line[n - 1] = shorten(points[n - 2], points[n - 1])
    if (arrow.both) {
      heads.push(head(points[1], points[0]))
      line[0] = shorten(points[1], points[0])
    }
    return {
      key: `${arrow.from}-${arrow.to}`,
      d: line.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' '),
      heads,
    }
  })

  const rects = [...boxes, ...groups]
  const minX = Math.min(...rects.map((r) => r.left)) - MARGIN
  const minY = Math.min(...rects.map((r) => r.top)) - MARGIN
  const maxX = Math.max(...rects.map((r) => r.right)) + MARGIN
  const maxY = Math.max(...rects.map((r) => r.bottom)) + MARGIN

  return {
    boxes,
    groups,
    arrows,
    viewBox: `${minX} ${minY} ${maxX - minX} ${maxY - minY}`,
    width: maxX - minX,
    height: maxY - minY,
  }
}
