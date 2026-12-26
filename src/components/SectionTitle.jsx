

function SectionTitle({id, className="", children}) {
  return (
    <h2 id={id} className={`title ${className}`.trim()}>{children}</h2>
  )
}

export default SectionTitle