import { Component, type ReactNode } from 'react'

type Props = { onRetry: () => void; children: ReactNode }

export class PageBoundary extends Component<Props, { error?: Error }> {
  state: { error?: Error } = {}

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="shell-message" role="alert">
        <h2>Cette page n’a pas pu s’afficher</h2>
        <p>{this.state.error.message}</p>
        <div>
          <button
            type="button"
            className="shell-button"
            onClick={() => {
              this.props.onRetry()
              this.setState({ error: undefined })
            }}
          >
            Réessayer
          </button>
          <button type="button" className="shell-button shell-button-quiet" onClick={() => window.location.reload()}>
            Recharger l’application
          </button>
        </div>
      </div>
    )
  }
}
