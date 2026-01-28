import React from 'react'

export const Label = ({ children, className = '' }) => (
  <label className={`block text-sm font-medium text-slate-700 ${className}`}>{children}</label>
)

export default Label
