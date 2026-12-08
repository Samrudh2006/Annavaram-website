import React from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF7F0] text-[#2E0B14] flex flex-col items-center justify-center p-6 text-center space-y-4">
          <h1 className="font-display text-3xl font-semibold">
            Something interrupted this view
          </h1>
          <p className="text-sm text-[#2E0B14/75] max-w-md">
            Please refresh the page or return to the Ratnagiri homepage.
          </p>
          <a
            href="/"
            className="px-6 py-2.5 rounded-full bg-[#2E0B14] text-[#F5A623] text-sm font-semibold"
          >
            Return Home
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
