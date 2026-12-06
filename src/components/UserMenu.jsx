import { signOut } from 'firebase/auth'
import { auth } from '../lib/firebase'
import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'

// The profile picture opens a menu. `popover` closes it on Escape or an outside click.
export default function UserMenu({ user, profile, onOpen }) {
  function choose(e, action) {
    e.currentTarget.closest('[popover]').hidePopover()
    action()
  }
  const item = 'flex w-full cursor-pointer items-center gap-3 rounded-lg p-2.5 text-left hover:bg-soft'

  return (
    <>
      <button type="button" popoverTarget="user-menu" aria-label="Open account menu" className="cursor-pointer rounded-full">
        <Avatar photo={profile?.photo} />
      </button>
      <div id="user-menu" popover="auto" className="menu w-72">
        <button className={`${item} mb-1 border-b border-soft`} onClick={(e) => choose(e, () => onOpen('account'))}>
          <Avatar photo={profile?.photo} />
          <span className="min-w-0">
            <span className="block truncate font-bold">{profile?.fullName || 'Add your name'}</span>
            <span className="block truncate text-sm text-muted">{user.email}</span>
          </span>
        </button>
        <button className={item} onClick={(e) => choose(e, () => onOpen('settings'))}><Icon name="settings" /> Settings</button>
        <button className={item} onClick={(e) => choose(e, () => onOpen('analytics'))}><Icon name="bar_chart" /> Analytics</button>
        <button className={`${item} error`} onClick={(e) => choose(e, () => signOut(auth))}><Icon name="logout" /> Log out</button>
      </div>
    </>
  )
}
