import React from 'react'

export const Input = React.forwardRef(({ className = '', ...props }, ref) => {
  return (
    <input ref={ref} className={`w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ${className}`} {...props} />
  )
})

export default Input
