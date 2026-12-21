import { Link } from 'react-router-dom'
import { featuredProjects, otherProjects } from '../data/projects'
import Container from './Container'
import SectionHeading from './SectionHeading'
import NumberedFlow from './NumberedFlow'
import { ProjectLabel, TagList, ProjectLinks } from './ProjectMeta'

function ReadMore() {
  return (
    <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
      Read more
      <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1">
        &rarr;
      </span>
    </span>
  )
}

// Big card for a featured project. The picture is its cover or first screenshot;
// without one, the card shows the project's flow as numbered steps instead.
function ProjectTile({ project }) {
  const picture = project.cover ?? project.images?.[0]
  const result = project.results?.[0]

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[20px] bg-card transition-shadow duration-200 hover:shadow-soft">
      <div className="bg-tint p-5 sm:aspect-[16/10] sm:p-7 md:aspect-[4/3] lg:aspect-[16/10]">
        {picture ? (
          <img
            src={picture.src}
            alt={picture.alt}
            width="1000"
            height="625"
            loading="lazy"
            className="aspect-[16/10] h-full w-full rounded-[10px] object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center py-4 sm:py-0">
            <NumberedFlow steps={project.flow} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <ProjectLabel project={project} />
        <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-heading">
          <Link to={`/project/${project.slug}`} className="card-link rounded-[20px] transition-colors group-hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-body">{project.summary}</p>
        {result && (
          <p className="mt-4 text-[15px] leading-relaxed text-body">
            <span className="font-semibold text-heading">{result.value}:</span> {result.label}
          </p>
        )}
        <TagList tags={project.tags} className="mt-5" />
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-7 text-[15px]">
          <ReadMore />
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

// One line in the "More projects" list: title, summary, then label and links on the right
function ProjectRow({ project }) {
  return (
    <li className="group relative grid gap-x-10 gap-y-3 border-b border-line-strong py-7 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,10rem)] md:items-baseline">
      <h4 className="text-xl font-bold tracking-[-0.015em] text-heading">
        <Link to={`/project/${project.slug}`} className="card-link rounded-lg transition-colors group-hover:text-accent">
          {project.title}
        </Link>
      </h4>
      <p className="leading-relaxed text-body">{project.summary}</p>
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[15px] md:flex-col md:items-end">
        <ProjectLabel project={project} />
        <ProjectLinks project={project} />
      </div>
    </li>
  )
}

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-16 bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading title="Things I've built">
          My favourites first. Each one says whether I built it alone, with a partner or with a team.
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectTile key={project.slug} project={project} />
          ))}
        </div>

        <h3 className="mt-20 mb-2 text-2xl font-bold tracking-[-0.02em] text-heading md:mt-24">More projects</h3>
        <ul className="border-t border-line-strong">
          {otherProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      </Container>
    </section>
  )
}
