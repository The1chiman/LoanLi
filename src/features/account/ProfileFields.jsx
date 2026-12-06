import { useState } from 'react'
import { shrinkPhoto } from './photo'
import Avatar from '../../components/Avatar.jsx'

// Used by both sign up and account settings.
export default function ProfileFields({ profile }) {
  const [photo, setPhoto] = useState(profile?.photo ?? '')
  const [problem, setProblem] = useState('')
  const today = new Date().toLocaleDateString('en-CA')

  async function choose(e) {
    const file = e.target.files[0]
    if (!file) return
    setProblem('')
    try {
      setPhoto(await shrinkPhoto(file))
    } catch {
      setProblem('That file could not be read as a picture.')
    }
  }

  return (
    <>
      <label className="block">Full name
        <input className="field" name="fullName" autoComplete="name" maxLength={80} required
          defaultValue={profile?.fullName} />
      </label>
      <label className="block">Birthday
        <input className="field" name="birthday" type="date" max={today} min="1900-01-01" required
          defaultValue={profile?.birthday} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <Avatar photo={photo} />
        <label className="min-w-0 flex-1 basis-40">Profile picture (optional)
          <input type="file" accept="image/*" onChange={choose} className="block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-soft file:px-3 file:py-1.5 file:font-medium file:text-text hover:file:brightness-95" />
        </label>
        {photo && <button type="button" className="btn-soft" onClick={() => setPhoto('')}>Remove</button>}
      </div>
      <input type="hidden" name="photo" value={photo} />
      <p role="alert" className="error text-sm empty:hidden">{problem}</p>
    </>
  )
}
