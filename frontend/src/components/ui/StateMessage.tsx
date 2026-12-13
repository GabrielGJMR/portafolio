import type { ReactNode } from 'react'

export function StateMessage({ children }: { children: ReactNode }) {
  return <p className="py-16 text-center text-sm text-bone-100/60">{children}</p>
}
