import React from 'react'

export const Select = React.forwardRef(({ className = '', children, ...props }, ref) => {
  return (
    <select ref={ref} className={`w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ${className}`} {...props}>
      {children}
    </select>
  )
})

export default Select
