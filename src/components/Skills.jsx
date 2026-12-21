import { skillGroups, certifications } from '../data/skills'
import Container from './Container'
import SectionHeading from './SectionHeading'
import DotList from './DotList'

// Thin line on top, bold heading, items on one line. The "learning" group is drawn in blue.
function SkillGroup({ heading, items, learning = false, keepTogether, className = '' }) {
  return (
    <div className={`border-t pt-5 ${learning ? 'border-accent' : 'border-heading'} ${className}`}>
      <h3 className={`text-lg font-bold ${learning ? 'text-accent' : 'text-heading'}`}>{heading}</h3>
      <p className="mt-3 leading-relaxed text-body">
        <DotList items={items} keepTogether={keepTogether} />
      </p>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-24 md:py-32">
      <Container>
        <SectionHeading title="What I work with">
          Things I've actually used in projects, labs and coursework.
        </SectionHeading>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <SkillGroup key={group.heading} heading={group.heading} items={group.skills} learning={group.learning} />
          ))}
          <SkillGroup
            heading="Certifications"
            items={certifications}
            keepTogether={false}
            className="sm:col-span-2 lg:col-span-3"
          />
        </div>
      </Container>
    </section>
  )
}
