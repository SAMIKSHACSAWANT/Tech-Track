export default function Pagination({ page, pageSize, total, onChange }) {
  const totalPages = Math.max(1, Math.ceil((total||0) / (pageSize||10)))
  const canPrev = page > 1
  const canNext = page < totalPages
  return (
    <div className="flex items-center gap-2">
      <button disabled={!canPrev} onClick={()=>onChange(page-1)} className="px-3 py-1 rounded border disabled:opacity-50">Prev</button>
      <span className="text-sm">Page {page} of {totalPages}</span>
      <button disabled={!canNext} onClick={()=>onChange(page+1)} className="px-3 py-1 rounded border disabled:opacity-50">Next</button>
    </div>
  )
}


