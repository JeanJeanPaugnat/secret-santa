import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { MAX_NAME_LENGTH, validateName } from '../../lib/validation'
import type { Participant } from '../../types'
import { Button } from '../ui/Button'

interface ParticipantFormProps {
  participants: Participant[]
  onAdd: (name: string) => void
}

/** Champ d'ajout d'un prénom (validation : non vide, pas de doublon). Entrée ou bouton pour valider. */
export function ParticipantForm({ participants, onAdd }: ParticipantFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const errorId = useId()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const validationError = validateName(value, participants)

    if (validationError) {
      setError(validationError)
      // Petite secousse du champ pour signaler l'erreur.
      animate(scope.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.4 })
    } else {
      onAdd(value)
      setValue('')
      setError(null)
    }
    // On garde le focus pour enchaîner les saisies (le clavier reste ouvert sur mobile).
    inputRef.current?.focus()
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="mb-2 block px-1 text-sm font-medium text-frost">
        Prénom du joueur
      </label>
      <div ref={scope} className="flex gap-2">
        <input
          ref={inputRef}
          id={inputId}
          autoFocus
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            if (error) setError(null)
          }}
          placeholder="Ex. : Lucas"
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="enter"
          maxLength={MAX_NAME_LENGTH + 10}
          aria-invalid={error !== null}
          aria-describedby={error ? errorId : undefined}
          className="min-h-12 min-w-0 flex-1 rounded-full bg-night-950/60 px-5 text-base text-snow ring-1 ring-snow/15 transition-shadow ring-inset placeholder:text-frost/50 focus:ring-2 focus:ring-gold-400 focus:outline-none aria-invalid:ring-2 aria-invalid:ring-santa-400"
        />
        <Button type="submit" className="min-h-12 shrink-0 px-4 sm:px-6" aria-label="Ajouter le joueur">
          <span aria-hidden="true" className="text-xl leading-none">
            +
          </span>
          <span className="hidden sm:inline">Ajouter</span>
        </Button>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            className="overflow-hidden px-5 text-sm text-santa-400"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto', paddingTop: 8 }}
            exit={{ opacity: 0, height: 0, paddingTop: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}
