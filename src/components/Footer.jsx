import { FaFacebook, FaGithub, FaInstagram } from 'react-icons/fa6'
import LegalLinks from './Legal.jsx'
import { CREATOR } from '../config/creator'
import { APP_VERSION } from '../config/version'

const SOCIALS = [
  ['instagram', 'Instagram', FaInstagram],
  ['facebook', 'Facebook', FaFacebook],
  ['github', 'GitHub', FaGithub],
]

export default function Footer() {
  const links = SOCIALS.filter(([key]) => CREATOR[key])
  return (
    <footer className="space-y-2 border-t border-soft px-4 py-5 text-center">
      {CREATOR.name && <p className="font-medium">Created by {CREATOR.name}</p>}
      {links.length > 0 && (
        <div className="flex justify-center gap-3">
          {links.map(([key, label, Logo]) => (
            // noreferrer: the other site gets no access to this tab or its address
            <a key={key} href={CREATOR[key]} target="_blank" rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`} title={label}
              className="icon-btn grid size-11 place-items-center">
              <Logo size={24} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
      <p className="text-sm text-muted">© {new Date().getFullYear()} LoanLi v{APP_VERSION}. Personal loan tracker.</p>
      <LegalLinks />
    </footer>
  )
}
