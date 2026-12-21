// A project's short flow steps as numbered circles joined by a thin line, last step in blue.
// Used on home page cards that have no screenshot.
export default function NumberedFlow({ steps }) {
  return (
    <ol className="w-full max-w-[19rem]">
      {steps.map((step, i) => {
        const last = i === steps.length - 1
        return (
          <li key={step} className={`relative flex gap-4 ${last ? '' : 'pb-4'}`}>
            {/* Line down to the next circle */}
            {!last && <span className="absolute top-8 bottom-0 left-[15.5px] w-px bg-line-strong" aria-hidden="true" />}
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                last ? 'border-accent bg-accent text-on-accent' : 'border-line-strong bg-card text-heading'
              }`}
            >
              {i + 1}
            </span>
            <span className="pt-1 text-[15px] leading-snug font-medium text-heading">{step}</span>
          </li>
        )
      })}
    </ol>
  )
}
