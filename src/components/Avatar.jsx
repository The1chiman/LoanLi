import Icon from './Icon.jsx'

export default function Avatar({ photo }) {
  return photo
    ? <img src={photo} alt="" className="size-12 shrink-0 rounded-full object-cover" />
    : <span className="grid size-12 shrink-0 place-items-center rounded-full bg-soft"><Icon name="person" /></span>
}
