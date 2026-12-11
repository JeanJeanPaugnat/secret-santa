import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Snowfall } from './components/ui/Snowfall'
import { useSecretSanta } from './hooks/useSecretSanta'
import { cn } from './lib/cn'
import { DrawScreen } from './screens/DrawScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ParticipantsScreen } from './screens/ParticipantsScreen'

/**
 * Composant racine : affiche l'écran courant avec une transition animée.
 * `MotionConfig reducedMotion="user"` respecte le réglage « réduire les animations » du système.
 */
function App() {
  const { state, actions } = useSecretSanta()

  function renderScreen() {
    switch (state.screen) {
      case 'home':
        return (
          <HomeScreen
            hasSession={state.participants.length > 0}
            onStart={() => actions.navigate(state.assignments ? 'draw' : 'participants')}
            onNewGame={actions.newGame}
          />
        )
      case 'participants':
        return (
          <ParticipantsScreen
            participants={state.participants}
            onAdd={actions.addParticipant}
            onRemove={actions.removeParticipant}
            onBack={() => actions.navigate('home')}
            onDraw={() => actions.draw(state.participants)}
          />
        )
      case 'draw':
        // Sécurité : sans tirage, on renvoie vers la saisie des participants.
        if (!state.assignments) return null
        return (
          <DrawScreen
            participants={state.participants}
            assignments={state.assignments}
            revealedIds={state.revealedIds}
            onRevealed={actions.markRevealed}
            onRedraw={() => actions.draw(state.participants)}
            onEditParticipants={actions.editParticipants}
            onBack={() => actions.navigate('home')}
          />
        )
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <Snowfall />
      <div className="relative">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={state.screen}
            // Accueil et joueurs sont pleine largeur (fonds de la maquette) ; le tirage reste centré.
            className={cn(
              state.screen === 'draw' && 'mx-auto w-full max-w-md px-4 md:max-w-2xl md:px-8 lg:max-w-5xl',
            )}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
