import { FiMail, FiLinkedin } from 'react-icons/fi'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-muted transition hover:text-accent">
            <FiMail size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted transition hover:text-accent">
            <FiLinkedin size={18} />
          </a>
          <span className="font-mono text-xs text-faint">dipbhowmick.com</span>
        </div>
      </div>
    </footer>
  )
}