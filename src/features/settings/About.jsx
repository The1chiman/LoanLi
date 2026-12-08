import Footer from '../../components/Footer.jsx'
import Logo from '../../components/Logo.jsx'
import { APP_VERSION } from '../../config/version'

export default function About() {
  return (
    <div className="space-y-2 text-center">
      <p className="text-xl font-bold text-brand"><Logo /></p>
      <p className="text-sm text-muted">Version {APP_VERSION}</p>
      <Footer />
    </div>
  )
}
