import { site } from '../data/site'
import Container from './Container'
import PillLink from './PillLink'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 py-24 md:py-36">
      <Container>
        <h2 className="text-[4rem] leading-[0.95] font-extrabold tracking-[-0.05em] text-heading sm:text-[6rem] lg:text-[8rem]">
          Let's talk.
        </h2>
        <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-body md:text-xl">
          I'm looking for full-time roles in IT support, infrastructure, cloud or security. Email is the best way to
          reach me.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <PillLink href={`mailto:${site.email}`} variant="solid">
            {site.email}
          </PillLink>
          <PillLink href={site.linkedin} newTab>
            LinkedIn
          </PillLink>
          <PillLink href={site.github} newTab>
            GitHub
          </PillLink>
          <PillLink href={site.resume} newTab>
            Resume
          </PillLink>
        </div>
      </Container>
    </section>
  )
}
