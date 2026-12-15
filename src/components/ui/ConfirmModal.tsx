import type { ReactNode } from 'react'
import { Button } from './Button'
import { ChunkyButton } from './ChunkyButton'
import { Modal } from './Modal'

interface ConfirmModalProps {
  open: boolean
  title: string
  children: ReactNode
  confirmLabel: string
  cancelLabel?: string
  tone?: 'primary' | 'danger'
  /**
   * `night` : panneau sombre (écran du tirage).
   * `sheet` : feuille blanche de la maquette Figma (« Nouvelle partie ? »).
   */
  variant?: 'night' | 'sheet'
  onConfirm: () => void
  onCancel: () => void
}

/** Modale de confirmation pour les actions sensibles (spoilers, réinitialisation…). */
export function ConfirmModal({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Annuler',
  tone = 'primary',
  variant = 'night',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (variant === 'sheet') {
    return (
      <Modal open={open} title={title} onClose={onCancel} variant="sheet">
        <div className="font-gummy text-xl text-ink-soft">{children}</div>
        {/* Action principale en premier, « Annuler » en simple lien sous le pouce. */}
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

  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <div className="text-frost">{children}</div>
      {/* Mobile : boutons empilés (action principale en bas, sous le pouce). PC : côte à côte. */}
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onCancel} autoFocus>
          {cancelLabel}
        </Button>
        <Button variant={tone} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
