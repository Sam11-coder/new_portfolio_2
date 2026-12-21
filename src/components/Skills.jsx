import { skillGroups } from '../data/skills'
import Container from './Container'
import SectionHeading from './SectionHeading'
import DotList from './DotList'

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-24 md:py-32">
      <Container>
        <SectionHeading title="What I work with">
          Things I've actually used in projects, labs and coursework.
        </SectionHeading>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.heading} className={`border-t pt-5 ${group.learning ? 'border-accent' : 'border-heading'}`}>
              <h3 className={`text-lg font-bold ${group.learning ? 'text-accent' : 'text-heading'}`}>{group.heading}</h3>
              <p className="mt-3 leading-relaxed text-body">
                <DotList items={group.skills} />
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
