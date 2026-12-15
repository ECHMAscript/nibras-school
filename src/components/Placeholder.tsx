import type { ReactNode } from 'react'
import { useLang } from '../lang'

const tag = { en: 'Placeholder', ar: 'محتوى مؤقت' }

/** Marks content the school has not supplied yet, so nobody mistakes it for the real thing. */
export function Placeholder({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { t } = useLang()
  return (
    <div className={`placeholder ${className}`} role="note">
      <span className="placeholder-tag">{t(tag)}</span>
      {children}
    </div>
  )
}
