import React, { createContext, useContext, useState } from 'react'

const DialogContext = createContext(null)

export function Dialog({ children, open: openProp, onOpenChange }) {
  const [openState, setOpenState] = useState(false)
  const isControlled = typeof openProp === 'boolean'
  const open = isControlled ? openProp : openState
  const setOpen = (v) => {
    if (isControlled) {
      onOpenChange && onOpenChange(v)
    } else {
      setOpenState(v)
      onOpenChange && onOpenChange(v)
    }
  }
  return (
    <DialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DialogContext.Provider>
  )
}

export function DialogTrigger({ children, asChild = false }) {
  const ctx = useContext(DialogContext)
  if (!ctx) return null
  const handle = (e) => {
    e?.preventDefault()
    ctx.setOpen(true)
  }
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: handle })
  }
  return (
    <button onClick={handle} className="inline-flex items-center gap-2">
      {children}
    </button>
  )
}

export function DialogContent({ children, className = '' }) {
  const ctx = useContext(DialogContext)
  if (!ctx) return null
  if (!ctx.open) return null
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${className}`}>
      <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-6">{children}</div>
    </div>
  )
}

export const DialogHeader = ({ children }) => (
  <div className="mb-4">{children}</div>
)

export const DialogTitle = ({ children }) => (
  <h3 className="text-lg font-semibold">{children}</h3>
)

export default Dialog
