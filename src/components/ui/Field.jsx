export default function Field({ label, form, name, as: Tag = 'input', className = '', children, required, ...props }) {
  const error = form.errors[name]
  return (
    <div className={className}>
      <label htmlFor={`f-${name}`} className="label">
        {label}
        {required && <span aria-hidden className="text-azure"> *</span>}
      </label>
      <Tag className="field" {...form.bind(name)} {...props}>{children}</Tag>
      {error && <p id={`f-${name}-error`} role="alert" className="mt-2 text-sm text-azure">{error}</p>}
    </div>
  )
}
