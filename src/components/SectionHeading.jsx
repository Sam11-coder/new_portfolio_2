// Section title on the left, an optional short line on the right (under it on phones).
export default function SectionHeading({ title, children }) {
  return (
    <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between md:gap-12">
      <h2 className="text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-heading md:text-[3.5rem]">
        {title}
      </h2>
      {children && <p className="max-w-[22rem] text-lg leading-relaxed text-body md:pb-1.5">{children}</p>}
    </div>
  )
}
