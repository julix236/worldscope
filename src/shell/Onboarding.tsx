import { useStored } from '../lib/storage'

export function Onboarding({ onSearch }: { onSearch: () => void }) {
  const [seen, setSeen] = useStored('worldscope-onboarding-v1', false)
  if (seen) return null
  return (
    <aside className="shell-onboarding" aria-labelledby="onboarding-title">
      <div>
        <h2 id="onboarding-title">Bienvenue sur WorldScope</h2>
        <p>Chaque donnée est reliée à sa source et à sa date. Vos suivis restent dans ce navigateur : aucun compte.</p>
      </div>
      <div>
        <button
          type="button"
          className="shell-button"
          onClick={() => {
            setSeen(true)
            onSearch()
          }}
        >
          Chercher un pays
        </button>
        <button type="button" className="shell-button shell-button-quiet" onClick={() => setSeen(true)}>
          Compris
        </button>
      </div>
    </aside>
  )
}
