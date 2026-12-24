import { contact } from '../../lib/site'

export default function SentNotice({ show, children }) {
  return (
    <div role="status">
      {show && (
        <p className="mt-5 border-l border-azure pl-4 text-sm leading-6">
          {children} If nothing opened, email us at <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      )}
    </div>
  )
}
