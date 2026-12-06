import Modal from './Modal.jsx'
import { usePopup } from '../lib/smooth'

const DOCS = {
  privacy: ['Privacy Policy', [
    ['What LoanLi stores', 'Your email, full name, birthday, optional profile picture, loan entries, categories and history log.'],
    ['Why', 'To sign you in, show your records and send account emails.'],
    ['Who can see it', 'The site administrator can see your name, birthday and email in an admin panel. That panel cannot open your loans, categories, history or profile picture. Whoever manages the Firebase project can technically access stored data.'],
    ['Services used', 'Google Firebase handles sign-in, the database and hosting. EmailJS receives your email address to send notices. Google Fonts supplies fonts and icons, so Google receives your IP address.'],
    ['Passwords', 'Firebase Authentication stores them in hashed form. LoanLi does not save them in its database.'],
    ['On your device', 'Your sign-in session and theme choice are kept in the browser.'],
    ['Your choices', 'You can edit your profile, turn off new-loan emails, export your entries, clear your data or delete your account in Settings. Exported files, emails already sent and records kept by EmailJS are not removed by deletion.'],
    ['Questions', 'Contact the person who runs this LoanLi site.'],
  ]],
  terms: ['Terms of Service', [
    ['The service', 'LoanLi is a personal tool for recording loans. It does not lend money, collect payments or give financial advice.'],
    ['Your account', 'Give accurate details, keep your password private and use only your own account.'],
    ['Your entries', 'You are responsible for what you enter. Check amounts and dates against your lender’s records.'],
    ['Acceptable use', 'Do not break the law with the service, try to reach other people’s data or disrupt it.'],
    ['Availability', 'The service is provided as is. It may have errors or be unavailable, so keep your own copies of important records.'],
    ['Ending use', 'You can delete your account at any time in Settings.'],
  ]],
}

export default function LegalLinks() {
  const [open, setOpen] = usePopup()
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {Object.entries(DOCS).map(([key, [title]]) => (
        <button type="button" key={key} className="text-link" onClick={() => setOpen(key)}>{title}</button>
      ))}
      {open && (
        <Modal title={DOCS[open][0]} onClose={() => setOpen(null)}>
          <div className="max-h-[65vh] space-y-3 overflow-y-auto text-left">
            {DOCS[open][1].map(([heading, body]) => (
              <section key={heading}><h3 className="font-bold">{heading}</h3><p>{body}</p></section>
            ))}
          </div>
        </Modal>
      )}
    </div>
  )
}
