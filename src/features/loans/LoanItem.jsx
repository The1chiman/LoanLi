import Icon from '../../components/Icon.jsx'
import { formatCents } from '../../lib/money'
import { daysLeft, dueText, paidOf, remainingOf } from './payments'

export default function LoanItem({ loan, category, onMove, onPay, onEdit, onDelete }) {
  const paid = paidOf(loan)
  const days = daysLeft(loan)
  return (
    // The name lets the browser follow this row when it moves or leaves.
    <li style={{ viewTransitionName: `loan-${loan.id}`, viewTransitionClass: 'row' }} className="card lift space-y-2">
      {/* Top: what and how much. Middle: due date and progress. Bottom: actions, so a narrow phone never squeezes the text. */}
      <div className="flex items-center gap-3">
        <Icon name={category?.icon ?? 'category'} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{loan.name}</p>
          <p className="text-sm text-muted">
            {category?.name ?? 'Uncategorised'}
            {!loan.paid && <> · <span className={days < 0 ? 'error' : ''}>{dueText(days)}</span></>}
          </p>
        </div>
        <p className="font-bold">{formatCents(loan.amountCents)}</p>
      </div>
      {!loan.paid && paid > 0 && (
        <div>
          <div className="h-1.5 overflow-hidden rounded-full bg-soft" role="img"
            aria-label={`${Math.round((paid / loan.amountCents) * 100)}% paid`}>
            <div className="h-full rounded-full bg-primary transition-[width] duration-700 ease-smooth" style={{ width: `${(paid / loan.amountCents) * 100}%` }} />
          </div>
          <p className="mt-1 text-xs text-muted">{formatCents(paid)} paid · {formatCents(remainingOf(loan))} left</p>
        </div>
      )}
      <div className="flex justify-end gap-1">
        {!loan.paid && (
          <button className="icon-btn" aria-label={`Add payment for ${loan.name}`} title="Payments" onClick={() => onPay(loan)}>
            <Icon name="add_card" />
          </button>
        )}
        <button className="icon-btn" onClick={() => onMove(loan)}
          aria-label={`Mark ${loan.name} as ${loan.paid ? 'unpaid' : 'paid'}`}
          title={loan.paid ? 'Mark unpaid' : 'Mark paid'}>
          <Icon name={loan.paid ? 'undo' : 'check_circle'} />
        </button>
        <button className="icon-btn" aria-label={`Edit ${loan.name}`} onClick={() => onEdit(loan)}>
          <Icon name="edit" />
        </button>
        <button className="icon-btn" aria-label={`Delete ${loan.name}`} onClick={() => onDelete(loan)}>
          <Icon name="delete" />
        </button>
      </div>
    </li>
  )
}
