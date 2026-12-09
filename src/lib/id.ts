/**
 * Génère un identifiant unique.
 * `crypto.randomUUID` n'existe qu'en contexte sécurisé (HTTPS / localhost) :
 * on prévoit un repli pour les tests sur mobile via l'IP locale en HTTP.
 */
export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}
