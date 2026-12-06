import Icon from '../../components/Icon.jsx'
import { formatCents } from '../../lib/money'

export default function LoanItem({ loan, category, onMove, onEdit, onDelete }) {
  return (
    // The name lets the browser follow this row when it moves or leaves.
    <li style={{ viewTransitionName: `loan-${loan.id}`, viewTransitionClass: 'row' }}
      className="card flex items-center gap-3">
      <Icon name={category?.icon ?? 'category'} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{loan.name}</p>
        <p className="text-sm text-muted">{category?.name ?? 'Uncategorised'}</p>
      </div>
      <p className="font-bold">{formatCents(loan.amountCents)}</p>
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
    </li>
  )
}
