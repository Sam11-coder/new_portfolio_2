import { site } from '../data/site'
import Container from './Container'
import SectionHeading from './SectionHeading'

const timeline = [
  { year: '2019', title: 'IT help support, Mehr', detail: 'A non-profit in Afghanistan. My first IT job.' },
  {
    year: '2023',
    title: "Arc'teryx, New Westminster",
    detail: 'Ran the press machines, then trained new staff on them.',
  },
  {
    year: '2025',
    title: 'BCIT, Computer Information Technology',
    detail: 'Networking, Linux, cloud, security and infrastructure as code. Graduated December 2026.',
  },
  {
    year: '2027',
    title: 'BCIT, Bachelor of Technology in Forensic Investigation (Digital Forensics and Cybersecurity)',
    detail: 'Starting January 2027, part-time.',
  },
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading title="A bit about me" />

        <div className="grid gap-10 md:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          {/* The current photo is small (264px), so it's shown small. For a bigger one, raise w-36 / h-36. */}
          <img
            src={site.photo}
            alt={`Photo of ${site.name}`}
            width="144"
            height="144"
            className="h-36 w-36 rounded-full object-cover"
          />

          <div className="max-w-[42rem]">
            <p className="text-lg leading-relaxed text-body md:text-xl">
              The part I enjoy most is the infrastructure side: setting up servers, wiring networks together, and making
              sure nobody gets in who shouldn't. I learn best by building things, breaking them, and figuring out why.
              That's how most of my side projects started.
            </p>

            <ol className="mt-12 border-t border-line-strong">
              {timeline.map((item) => (
                <li key={item.year} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 border-b border-line-strong py-5">
                  <span className="font-bold text-accent tabular-nums">{item.year}</span>
                  <div>
                    <p className="font-semibold text-heading">{item.title}</p>
                    <p className="mt-1 leading-relaxed text-body">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
