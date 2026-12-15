import type { ReactNode } from 'react'
import { ChunkyButton } from './ChunkyButton'
import { Modal } from './Modal'

interface ConfirmModalProps {
  open: boolean
  title: string
  children: ReactNode
  confirmLabel: string
  cancelLabel?: string
  tone?: 'primary' | 'danger'
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Modale de confirmation pour les actions sensibles (spoilers, réinitialisation…),
 * dans le style de la feuille Figma « Nouvelle partie ? ».
 */
export function ConfirmModal({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Annuler',
  tone = 'primary',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <div className="font-gummy text-xl text-ink-soft">{children}</div>
      {/* Action principale en premier, « Annuler » en simple texte juste dessous. */}
      <div className="mt-[41px] flex flex-col gap-2.5">
        <ChunkyButton tone={tone === 'danger' ? 'cherry' : 'leaf'} size="form" onClick={onConfirm} className="mx-[3px]">
          {confirmLabel}
        </ChunkyButton>
        <button
          type="button"
          onClick={onCancel}
          autoFocus
          className="h-[51px] cursor-pointer rounded-[15px] font-gummy text-2xl font-extrabold text-ink-mute transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-3 focus-visible:outline-gold-400"
        >
          {cancelLabel}
        </button>
      </div>
    </Modal>
  )
}
