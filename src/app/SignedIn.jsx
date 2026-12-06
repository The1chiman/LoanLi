import { useState } from 'react'
import { useProfile } from '../features/account/useProfile'
import AnalyticsPage from '../features/analytics/AnalyticsPage.jsx'
import { useCategories } from '../features/categories/useCategories'
import LoansPage from '../features/loans/LoansPage.jsx'
import { sortLoans } from '../features/loans/sort'
import { useLoans } from '../features/loans/useLoans'
import SettingsPage from '../features/settings/SettingsPage.jsx'
import { smooth } from '../lib/smooth'

// Loads the user's data once and decides which page shows it.
export default function SignedIn({ user }) {
  const { loans, error: loansError } = useLoans(user.uid)
  const { categories, error: categoriesError } = useCategories(user.uid)
  const { profile, error: profileError } = useProfile(user.uid)
  const [page, setPage] = useState('list') // list, settings, account or analytics
  // Kept here so the choices survive a visit to another page.
  const [sort, setSort] = useState('newest')
  const [showPaid, setShowPaid] = useState(false)

  const open = (next) => smooth(() => setPage(next))
  const back = () => open('list')

  if (page === 'analytics' && categories) {
    return <AnalyticsPage loans={loans ?? []} categories={categories} onBack={back} />
  }
  if (page !== 'list' && categories) {
    return (
      <SettingsPage user={user} profile={profile} categories={categories} openAccount={page === 'account'}
        loans={sortLoans(loans ?? [], sort, categories)} onBack={back} />
    )
  }
  return (
    <LoansPage user={user} profile={profile} categories={categories} loans={loans}
      loadError={loansError || categoriesError || profileError}
      view={{ sort, setSort, showPaid, setShowPaid }} onOpen={open} />
  )
}
