import React from 'react'

export const Button = React.forwardRef(({ children, className = '', size = 'md', ...props }, ref) => {
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  }
  return (
    <button ref={ref} className={`inline-flex items-center justify-center rounded-md bg-teal-500 text-white ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
})

export default Button
