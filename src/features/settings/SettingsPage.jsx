import Section from './Section.jsx'
import AccountProfile from '../account/AccountProfile.jsx'
import DangerZone from '../account/DangerZone.jsx'
import Appearance from './Appearance.jsx'
import CategorySettings from '../categories/CategorySettings.jsx'
import ExportButtons from '../export/ExportButtons.jsx'
import HistoryLog from '../history/HistoryLog.jsx'
import Icon from '../../components/Icon.jsx'
import About from './About.jsx'

export default function SettingsPage({ user, profile, categories, loans, openAccount, onBack }) {
  return (
    <>
    <main className="mx-auto w-full max-w-xl flex-1 space-y-3 p-4">
      <button className="btn-soft flex items-center gap-1" onClick={onBack}>
        <Icon name="arrow_back" /> Back to loans
      </button>
      <h1 className="text-2xl font-bold text-brand">Settings</h1>
      <Section icon="manage_accounts" title="Account" defaultOpen={openAccount}>
        {profile ? <AccountProfile user={user} profile={profile} /> : <p>Loading…</p>}
        <DangerZone user={user} />
      </Section>
      <Section icon="palette" title="Appearance"><Appearance /></Section>
      <Section icon="category" title="Categories"><CategorySettings uid={user.uid} categories={categories} /></Section>
      <Section icon="download" title="Export">
        {loans.length > 0 ? <ExportButtons loans={loans} categories={categories} /> : <p>No loans to export yet.</p>}
      </Section>
      <Section icon="history" title="History log"><HistoryLog uid={user.uid} /></Section>
      <Section icon="info" title="About"><About /></Section>
    </main>
    </>
  )
}
