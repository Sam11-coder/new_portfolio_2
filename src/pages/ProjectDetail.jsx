import { useCallback, useEffect } from 'react'
import { useParams, Link, useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'
import { diagrams } from '../data/diagrams'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Container from '../components/Container'
import PillLink from '../components/PillLink'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import DotList from '../components/DotList'
import ImageViewer from '../components/ImageViewer'
import { TagList } from '../components/ProjectMeta'

function Section({ title, children }) {
  return (
    <section className="border-t border-line py-12 md:py-16">
      <h2 className="mb-6 text-[1.75rem] font-bold tracking-[-0.025em] text-heading">{title}</h2>
      {children}
    </section>
  )
}

function Prose({ children }) {
  return <div className="max-w-[42rem] text-lg leading-relaxed text-body">{children}</div>
}

function BackLink() {
  return (
    <Link
      to={{ pathname: '/', hash: '#work' }}
      className="group inline-flex items-center gap-2 font-medium text-body transition-colors hover:text-heading"
    >
      <span aria-hidden="true" className="transition-transform duration-150 group-hover:-translate-x-1">
        &larr;
      </span>
      Back to projects
    </Link>
  )
}

// Previous / next project at the bottom of the page. Both wrap around the list.
function PrevNext({ index }) {
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  return (
    <nav aria-label="More projects" className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
      <Link to={`/project/${prev.slug}`} className="group rounded-[20px] bg-surface p-6 transition-colors">
        <span className="flex items-center gap-2 text-sm text-muted">
          <span aria-hidden="true" className="transition-transform duration-150 group-hover:-translate-x-1">
            &larr;
          </span>
          Previous project
        </span>
        <span className="mt-2 block text-lg font-bold text-heading transition-colors group-hover:text-accent">{prev.title}</span>
      </Link>
      <Link to={`/project/${next.slug}`} className="group rounded-[20px] bg-surface p-6 transition-colors sm:text-right">
        <span className="flex items-center gap-2 text-sm text-muted sm:justify-end">
          Next project
          <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1">
            &rarr;
          </span>
        </span>
        <span className="mt-2 block text-lg font-bold text-heading transition-colors group-hover:text-accent">{next.title}</span>
      </Link>
    </nav>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const location = useLocation()
  const navigate = useNavigate()

  // The open picture is kept in the browser history, so the phone's back button closes the
  // viewer instead of leaving the page. Moving between pictures replaces that entry.
  const openPhoto = location.state?.photo ?? null
  const showPhoto = useCallback(
    (i) => navigate(location.pathname, { state: { photo: i }, replace: openPhoto != null }),
    [navigate, location.pathname, openPhoto],
  )
  const closePhoto = useCallback(() => navigate(-1), [navigate])

  useEffect(() => {
    document.title = `${project ? project.title : 'Project not found'} | Sameer Ahmadi`
    window.scrollTo(0, 0)
  }, [project])

  if (!project) {
    return (
      <>
        <Nav />
        <main id="main" tabIndex={-1}>
          <Container narrow className="py-32">
            <h1 className="mb-6 text-4xl font-extrabold tracking-[-0.035em] text-heading">Project not found</h1>
            <BackLink />
          </Container>
        </main>
        <Footer />
      </>
    )
  }

  const diagram = diagrams[project.slug]
  const hasLinks = project.github || project.liveDemo || project.privateRepo

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Container narrow className="pt-10 pb-24 md:pt-14">
          <BackLink />

          <header className="pt-10 pb-12 md:pt-14 md:pb-16">
            <h1 className="max-w-[16em] text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.04em] text-heading sm:text-[3.5rem] lg:text-[4rem]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-[42rem] text-xl leading-relaxed text-body">{project.summary}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="rounded-full border border-line-strong px-3.5 py-1 text-sm font-semibold text-heading">
                {project.team}
              </span>
              {project.status && <span className="text-[15px] text-muted">{project.status}</span>}
            </div>
            <TagList tags={project.tags} className="mt-4" />
          </header>

          {project.whyBuilt && (
            <Section title="Overview">
              <Prose>
                <p>{project.whyBuilt}</p>
              </Prose>
            </Section>
          )}

          <Section title="How it works">
            {diagram && (
              <div className="mb-10">
                <ArchitectureDiagram diagram={diagram} />
              </div>
            )}
            <Prose>
              <ol className="space-y-4">
                {project.howItWorks.map((step, i) => (
                  <li key={step} className="grid grid-cols-[2rem_minmax(0,1fr)]">
                    <span className="font-bold text-accent tabular-nums">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-8">
                <span className="font-semibold text-heading">Built with: </span>
                <DotList items={project.techStack} />
              </p>
            </Prose>
          </Section>

          <Section title={project.decisionsTitle ?? 'What I did'}>
            <Prose>
              {project.myPart && <p className="mb-8 text-heading">{project.myPart}</p>}
              {/* On team projects, label the list so it doesn't read as if I made every call alone */}
              {project.myPart && <h3 className="mb-4 text-base font-semibold text-heading">Key decisions</h3>}
              <ul className="space-y-4">
                {project.decisions.map((d) => (
                  <li key={d} className="relative pl-6">
                    <span aria-hidden="true" className="absolute left-0 text-muted">
                      &ndash;
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </Prose>
          </Section>

          {project.results && (
            <Section title="Results">
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {project.results.map((r) => (
                  <div key={r.label}>
                    <p className="text-[2.5rem] leading-none font-extrabold tracking-[-0.04em] text-heading">{r.value}</p>
                    <p className="mt-3 text-lg leading-relaxed text-body">{r.label}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {project.images?.length > 0 && (
            <Section title={project.imagesTitle ?? 'Screenshots'}>
              <div className="space-y-8">
                {project.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => showPhoto(i)}
                    aria-haspopup="dialog"
                    className="block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line transition-colors hover:border-line-strong"
                  >
                    <img src={img.src} alt={img.alt} loading="lazy" className="block h-auto w-full" />
                    <span className="sr-only"> (view larger)</span>
                  </button>
                ))}
              </div>
              <ImageViewer
                images={project.images}
                title={project.imagesTitle ?? 'Screenshots'}
                index={openPhoto}
                onShow={showPhoto}
                onClose={closePhoto}
              />
            </Section>
          )}

          {hasLinks && (
            <Section title={project.liveDemo ? 'Code and demo' : 'Code'}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {project.github && (
                  <PillLink href={project.github} variant="dark" newTab>
                    View on GitHub
                  </PillLink>
                )}
                {project.liveDemo && (
                  <PillLink href={project.liveDemo} newTab>
                    Live demo
                  </PillLink>
                )}
                {project.privateRepo && <p className="text-muted">{project.privateRepo}</p>}
              </div>
            </Section>
          )}

          <PrevNext index={index} />
        </Container>
      </main>
      <Footer />
    </>
  )
}
