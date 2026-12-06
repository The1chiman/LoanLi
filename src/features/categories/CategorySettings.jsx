import { useState } from 'react'
import { ICONS } from './categories'
import { deleteCategory, saveCategory } from './categoryService'
import Icon from '../../components/Icon.jsx'
import { usePopup } from '../../lib/smooth'
import Modal from '../../components/Modal.jsx'

export default function CategorySettings({ uid, categories }) {
  const [editing, setEditing] = usePopup()
  const [deleting, setDeleting] = usePopup()
  const [error, setError] = useState('')

  function save(data, id) {
    setError('')
    setEditing(null)
    saveCategory(uid, data, id).catch(() => setError('Could not save the category.'))
  }

  function remove() {
    setDeleting(null)
    setError('')
    deleteCategory(uid, deleting.id).catch(() => setError('Could not delete the category.'))
  }

  return (
    <div className="space-y-3">
      <CategoryForm categories={categories} submitLabel="Add category" onSave={save} />
      <p role="alert" className="error empty:hidden">{error}</p>

      <ul className="space-y-2">
        {categories.map((category) => (
          <li key={category.id}
            style={{ viewTransitionName: `category-${category.id}`, viewTransitionClass: 'row' }}
            className="card flex items-center gap-3">
            <Icon name={category.icon} />
            <p className="min-w-0 flex-1 truncate font-medium">{category.name}</p>
            <button className="icon-btn" aria-label={`Edit ${category.name}`} onClick={() => setEditing(category)}>
              <Icon name="edit" />
            </button>
            {/* Keep at least one, so a new loan always has a category to pick. */}
            {categories.length > 1 && (
              <button className="icon-btn" aria-label={`Delete ${category.name}`} onClick={() => setDeleting(category)}>
                <Icon name="delete" />
              </button>
            )}
          </li>
        ))}
      </ul>

      {editing && (
        <Modal title="Edit category" onClose={() => setEditing(null)}>
          <CategoryForm categories={categories} category={editing} submitLabel="Save changes" onSave={save} />
        </Modal>
      )}
      {deleting && (
        <Modal title="Delete this category?" onClose={() => setDeleting(null)}>
          <p>Loans in "{deleting.name}" are kept and will show as Uncategorised.</p>
          <div className="mt-4 flex justify-end gap-4">
            <button className="btn-soft" onClick={() => setDeleting(null)}>Cancel</button>
            <button className="btn" onClick={remove}>Delete</button>
          </div>
        </Modal>
      )}
    </div>
  )
}

function CategoryForm({ categories, category, submitLabel, onSave }) {
  const [name, setName] = useState(category?.name ?? '')
  const [icon, setIcon] = useState(category?.icon ?? ICONS[0])
  const [problem, setProblem] = useState('')

  function submit(e) {
    e.preventDefault()
    const clean = name.trim()
    const taken = categories.some(
      (c) => c.id !== category?.id && c.name.toLowerCase() === clean.toLowerCase())
    if (!clean || taken) return setProblem(taken ? 'That name is already used.' : 'Enter a name.')
    setProblem('')
    onSave({ name: clean, icon }, category?.id)
    if (!category) setName('')
  }

  return (
    <form onSubmit={submit} className="card space-y-3">
      <label className="block">Category name
        <input className="field" value={name} maxLength={40} required onChange={(e) => setName(e.target.value)} />
      </label>
      <fieldset>
        <legend>Icon</legend>
        <div className="flex flex-wrap gap-1">
          {ICONS.map((option) => (
            <button key={option} type="button" aria-label={option.replaceAll('_', ' ')}
              aria-pressed={icon === option} onClick={() => setIcon(option)}
              className="cursor-pointer rounded-lg border border-soft p-2 aria-pressed:bg-primary aria-pressed:text-on-primary">
              <Icon name={option} />
            </button>
          ))}
        </div>
      </fieldset>
      <p role="alert" className="error text-sm empty:hidden">{problem}</p>
      <button className="btn w-full">{submitLabel}</button>
    </form>
  )
}
