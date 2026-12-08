// The LoanLi mark beside its name. The picture is decoration, so the text carries the meaning.
export default function Logo({ className = '' }) {
  return (
    <span className="inline-flex items-center gap-2">
      <img src="/logo.png" alt="" className={`size-8 ${className}`} /> LoanLi
    </span>
  )
}
