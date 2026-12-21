import { site } from '../data/site'
import Container from './Container'
import PillLink from './PillLink'

export default function Hero() {
  return (
    <section>
      <Container className="pt-16 pb-24 sm:pt-24 md:pt-32 md:pb-36">
        <h1 className="max-w-[17em] text-[2.5rem] leading-[1.06] font-extrabold tracking-[-0.04em] text-heading sm:text-[3.5rem] lg:text-[4.5rem]">
          I'm Sameer. I build servers, networks and cloud setups, and this site runs on one of them at home.
        </h1>

        <ul className="mt-8 flex flex-wrap gap-2">
          <li className="rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-body">{site.location}</li>
          <li className="rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-body">Open to full-time IT roles</li>
        </ul>

        <p className="mt-8 max-w-[38rem] text-lg leading-relaxed text-body md:text-xl">
          Computer Information Technology graduate from BCIT. I like building things that actually run: servers, cloud
          setups and tools that save people time.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <PillLink href="#work" variant="solid">
            See my work
          </PillLink>
          <PillLink href={site.resume} newTab>
            Resume
          </PillLink>
        </div>
      </Container>
    </section>
  )
}
