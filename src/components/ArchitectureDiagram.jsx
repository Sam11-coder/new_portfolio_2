import { useId } from 'react'
import { layoutDiagram } from '../lib/diagramLayout'

const NAME_LINE = 20
const SUB_LINE = 18

// One box: a name and up to two short lines under it, centred.
function Box({ box }) {
  const sub = box.sub ?? []
  const top = box.cy - (NAME_LINE + SUB_LINE * sub.length) / 2
  const nameFill = box.key ? 'fill-on-accent' : 'fill-heading'
  const subFill = box.key ? 'fill-on-accent' : 'fill-muted'

  return (
    <g>
      <rect
        x={box.x + 0.5}
        y={box.y + 0.5}
        width={box.w - 1}
        height={box.h - 1}
        rx="7"
        className={box.key ? 'fill-accent stroke-accent' : 'fill-card stroke-line-strong'}
      />
      <text x={box.cx} y={top + NAME_LINE / 2} textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="600" className={nameFill}>
        {box.name}
      </text>
      {sub.map((line, i) => (
        <text
          key={line}
          x={box.cx}
          y={top + NAME_LINE + SUB_LINE * i + SUB_LINE / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="14"
          className={subFill}
        >
          {line}
        </text>
      ))}
    </g>
  )
}

function DiagramSvg({ diagram, mode, className }) {
  const id = useId()
  const { boxes, groups, arrows, viewBox, width, height } = layoutDiagram(diagram, mode)

  return (
    <svg
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      viewBox={viewBox}
      width={width}
      height={height}
      className={`mx-auto h-auto max-w-full ${className}`}
    >
      <title id={`${id}-title`}>{`${diagram.title} diagram`}</title>
      <desc id={`${id}-desc`}>{diagram.desc}</desc>

      {groups.map((g) => (
        <g key={g.label}>
          <rect
            x={g.left + 0.5}
            y={g.top + 0.5}
            width={g.right - g.left - 1}
            height={g.bottom - g.top - 1}
            rx="10"
            fill="none"
            strokeDasharray="5 4"
            className="stroke-muted"
          />
          <text
            x={{ left: g.left + 12, center: (g.left + g.right) / 2, right: g.right - 12 }[g.labelAlign]}
            y={g.top + 18}
            textAnchor={{ left: 'start', center: 'middle', right: 'end' }[g.labelAlign]}
            dominantBaseline="central"
            fontSize="14"
            fontWeight="500"
            className="fill-muted"
          >
            {g.label}
          </text>
        </g>
      ))}

      {arrows.map((a) => (
        <g key={a.key}>
          <path d={a.d} fill="none" strokeWidth="1.25" className="stroke-heading" />
          {a.heads.map((h) => (
            <path key={h} d={h} className="fill-heading" />
          ))}
        </g>
      ))}

      {boxes.map((box) => (
        <Box key={box.id} box={box} />
      ))}
    </svg>
  )
}

// A project's architecture diagram. Two hand-placed layouts of the same diagram:
// left to right on desktop, top to bottom on phones. Only the one on screen is read out.
export default function ArchitectureDiagram({ diagram }) {
  return (
    <figure className="-mx-5 bg-tint px-5 py-8 sm:mx-0 sm:rounded-2xl sm:p-8">
      <DiagramSvg diagram={diagram} mode="wide" className="hidden lg:block" />
      <DiagramSvg diagram={diagram} mode="narrow" className="lg:hidden" />
      {diagram.caption && <figcaption className="mt-6 text-center text-sm text-balance text-muted">{diagram.caption}</figcaption>}
    </figure>
  )
}
