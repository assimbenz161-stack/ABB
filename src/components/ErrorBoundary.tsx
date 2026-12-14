import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const msg = error instanceof Error ? error.message : String(error ?? 'Unexpected error');
    return { hasError: true, errorMessage: msg };
  }

  componentDidCatch(error: unknown, errorInfo: React.ErrorInfo): void {
    console.error('Abyssal Legends ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      let friendly = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage) as {
          error?: string;
          operationType?: string;
          path?: string;
        };
        if (parsed && typeof parsed.error === 'string') {
          friendly = `Cloud Sync (${parsed.operationType ?? 'op'} @ ${parsed.path ?? 'unknown'}): ${parsed.error}`;
        }
      } catch {
        // Non-JSON error
      }

      return (
        <div className="min-h-[100dvh] w-full bg-[#090b10] text-[#f3ead8] flex items-center justify-center p-6">
          <div className="fantasy-panel max-w-lg w-full rounded-xl p-6 space-y-4 text-center border border-amber-500/45">
            <h2 className="font-display text-lg font-bold tracking-widest text-amber-300">
              ARCHIVE RECOVERY
            </h2>
            <p className="text-xs text-[#d7c6aa] leading-relaxed break-words">
              {friendly || 'An unexpected error interrupted this screen.'}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="btn-bronze-gold px-5 py-2 rounded font-display text-xs font-bold tracking-wider text-amber-100 cursor-pointer"
              >
                CONTINUE
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-bronze-stone px-5 py-2 rounded font-display text-xs font-bold tracking-wider text-[#f3ead8] cursor-pointer"
              >
                RELOAD
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
