import { Component, type ErrorInfo, type ReactNode } from 'react'
import { useLocale } from '../lib/locale'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

interface ErrorFallbackProps {
  onRetry: () => void
}

function ErrorFallback({ onRetry }: ErrorFallbackProps) {
  const { t } = useLocale()

  return (
    <div
      role="alert"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-6 p-8 text-center"
    >
      <h1 className="font-display text-2xl text-ink">{t('errorFallbackTitle')}</h1>
      <button
        type="button"
        onClick={onRetry}
        className="rounded bg-terracotta px-6 py-3 text-base font-semibold text-white"
      >
        {t('errorRetry')}
      </button>
    </div>
  )
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught an error', error, errorInfo)
  }

  handleRetry = (): void => {
    this.setState({ hasError: false })
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return <ErrorFallback onRetry={this.handleRetry} />
    }
    return this.props.children
  }
}
