import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { useId, useState, type CSSProperties, type FormEvent } from 'react'
import pencil from '../../assets/participants/icon-pencil.svg'
import { pickAnimal } from '../../lib/animals'
import { MAX_NAME_LENGTH, validateName } from '../../lib/validation'
import type { Participant } from '../../types'
import { AnimalAvatar } from '../ui/AnimalAvatar'
import { ChunkyButton } from '../ui/ChunkyButton'
import { Modal } from '../ui/Modal'

const PLACEHOLDER = 'Prénom'

interface AddPlayerDialogProps {
  open: boolean
  participants: Participant[]
  onAdd: (name: string) => void
  onClose: () => void
}

/**
 * Fenêtre d'ajout d'un joueur (maquette Figma) : aperçu de l'animal qui lui sera attribué,
 * prénom éditable, bouton « Valider ». Le formulaire est démonté à la fermeture : il repart vide.
 */
export function AddPlayerDialog({ open, participants, onAdd, onClose }: AddPlayerDialogProps) {
  return (
    <Modal open={open} title="Ajouter un joueur" onClose={onClose} variant="card" hideTitle>
      <AddPlayerForm
        participants={participants}
        onAdd={(name) => {
          onAdd(name)
          onClose()
        }}
      />
    </Modal>
  )
}

interface AddPlayerFormProps {
  participants: Participant[]
  onAdd: (name: string) => void
}

function AddPlayerForm({ participants, onAdd }: AddPlayerFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const inputId = useId()
  const errorId = useId()

  // Aperçu : l'animal que le reducer attribuera au prochain joueur.
  const preview: Participant = { id: 'preview', name: value, animal: pickAnimal(participants) }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const validationError = validateName(value, participants)

    if (validationError) {
      setError(validationError)
      // Petite secousse du prénom pour signaler l'erreur.
      animate(scope.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.4 })
      return
    }
    onAdd(value)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[19px] md:gap-6">
      <div className="flex flex-col items-center gap-4">
        <motion.div
          className="w-24 md:w-28"
          initial={{ scale: 0.5, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.1 }}
        >
          <AnimalAvatar participant={preview} />
        </motion.div>

        <div ref={scope} className="flex max-w-full items-center justify-center gap-[11px]">
          {/* Le crayon fait partie du libellé : cliquer dessus place le curseur dans le champ. */}
          <label htmlFor={inputId} className="shrink-0 cursor-text">
            <img src={pencil} alt="" width={24} height={24} />
            <span className="sr-only">Prénom du joueur</span>
          </label>
          <input
            id={inputId}
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              if (error) setError(null)
            }}
            placeholder={PLACEHOLDER}
            autoFocus
            autoComplete="off"
            autoCapitalize="words"
            enterKeyHint="done"
            maxLength={MAX_NAME_LENGTH + 10}
            aria-invalid={error !== null}
            aria-describedby={error ? errorId : undefined}
            // Le champ s'ajuste au prénom pour que le crayon reste collé au texte, comme sur la maquette :
            // `field-sizing: content` quand le navigateur le gère, sinon une largeur estimée.
            style={{ '--chars': Math.max(value.length, PLACEHOLDER.length) } as CSSProperties}
            className="w-[calc(var(--chars)*0.8ch+0.25ch)] max-w-full min-w-0 supports-[field-sizing:content]:w-auto supports-[field-sizing:content]:field-sizing-content border-b-2 border-dashed border-transparent bg-transparent font-gummy text-[36px] leading-tight font-extrabold text-ink placeholder:text-ink/25 focus:border-ink/20 focus:outline-none aria-invalid:border-cherry-500"
          />
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              id={errorId}
              role="alert"
              className="-mt-2 text-center font-gummy text-lg font-bold text-cherry-500"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <ChunkyButton type="submit" tone="leaf" size="form" className="mx-[3px]">
        Valider
      </ChunkyButton>
    </form>
  )
}
