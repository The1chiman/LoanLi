import Icon from '../../components/Icon.jsx'

// A collapsible settings group using the browser's <details>. Sharing one `name`
// closes the others. The open and close animation is in index.css.
export default function Section({ icon, title, defaultOpen, children }) {
  return (
    <details name="settings" open={defaultOpen} className="section card group">
      <summary className="flex cursor-pointer items-center gap-3 font-bold">
        <Icon name={icon} />
        <span className="flex-1">{title}</span>
        <span className="transition-transform duration-300 group-open:rotate-180"><Icon name="expand_more" /></span>
      </summary>
      <div className="space-y-4 pt-4">{children}</div>
    </details>
  )
}
