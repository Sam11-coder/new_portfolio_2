import { site } from '../data/site'
import Container from './Container'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <p>Served from my home server in {site.location}</p>
      </Container>
    </footer>
  )
}
