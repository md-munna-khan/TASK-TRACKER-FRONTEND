import React from 'react'

export const Textarea = React.forwardRef(({ className = '', ...props }, ref) => {
  return (
    <textarea ref={ref} className={`w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ${className}`} {...props} />
  )
})

export default Textarea
